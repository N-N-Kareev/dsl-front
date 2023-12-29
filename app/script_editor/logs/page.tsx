'use client';

import { Header } from '@/src/components/Header/Header';
import ScriptLogsBody from '@/src/components/ScriptLogsBody/ScriptLogsBody';
import ScriptLogsSubHeader from '@/src/components/AllSubHeaders/ScriptLogsSubHeader/ScriptLogsSubHeader';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { useEffect, useState } from 'react';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';
import { useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { Loading } from '@/src/components/Loading/Loading';
import { LogsData } from '@/src/store/counter/scriptLogsSlice';
import { store } from '@/src/store/store';
import { getScriptLogs } from '@/src/store/actions/getScriptLogs';
import { getScriptOne } from '@/src/store/actions/getScriptOne';
import { ScriptOne } from '@/src/store/counter/scriptOneSlice';

const ScriptLogs = () => {
  const [barOpen, setBarOpen] = useState<boolean>(true);

  const searchParams = useSearchParams();
  const scriptId = searchParams.get('scriptId');

  useEffect(() => {
    if (scriptId) {
      store.dispatch(getScriptLogs(scriptId));
      store.dispatch(getScriptOne(scriptId));
    }
  }, [scriptId]);

  const scriptLogs: LogsData = useSelector((state: State) => state.scriptLogs);
  const scriptData: ScriptOne = useSelector((state: State) => state.scriptOne);

  if (!scriptLogs || !scriptData) {
    return <Loading />;
  }

  return (
    <WrapperBox>
      <SidebarProcedural
        barOpen={barOpen}
        setBarOpen={setBarOpen}
      />
      <ContentWrapper sx={{ paddingLeft: '30px', paddingRight: '30px' }}>
        <Header
          openSearch={true}
          setBarOpen={setBarOpen}
        />
        <ScriptLogsSubHeader
          pageName='Script'
          scriptData={scriptData}
        />
        <ScriptLogsBody
          scriptData={scriptData}
          scriptLogs={scriptLogs.content}
        />
      </ContentWrapper>
    </WrapperBox>
  );
};

export default ScriptLogs;
