'use client';

import { Header } from '@/src/components/Header/Header';
import ScriptLogsBody from '@/src/components/ScriptLogsBody/ScriptLogsBody';
import ScriptLogsSubHeader from '@/src/components/AllSubHeaders/ScriptLogsSubHeader/ScriptLogsSubHeader';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { useEffect, useState } from 'react';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';
import { useSearchParams } from 'next/navigation';
import { store } from '@/src/store/store';
import { getScriptLogs } from '@/src/store/actions/getScriptLogs';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';

const ScriptLogs = () => {
  const fileName = 'Script “Finanaz putFintable test”';
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [state, setState] = useState(0);

  const searchParams = useSearchParams();

  const scriptId = searchParams.get('scriptId');

  useEffect(() => {
    if (scriptId) {
      store.dispatch(getScriptLogs(scriptId));
    }
  }, [scriptId]);

  //scriptId !== null

  //useSelector((state: State) => state.scriptsLogsSlice.name)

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
          pageName={'ABOBA'}
          state={state}
          setState={setState}
        />
        <ScriptLogsBody
          state={state}
          setState={setState}
        />
      </ContentWrapper>
    </WrapperBox>
  );
};

export default ScriptLogs;
