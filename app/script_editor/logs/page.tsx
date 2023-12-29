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
import { ScriptInterface } from '@/src/store/counter/scriptsSlice';
import { useAppDispatch } from '@/src/hooks/typedAsyncThunk';
// import { getScriptLogsThunk } from '@/src/store/axiosImplemented/asyncThunks/getScriptLogsThunk';

const ScriptLogs = () => {
  const dispatch = useAppDispatch();

  const [barOpen, setBarOpen] = useState<boolean>(true);

  const searchParams = useSearchParams();
  const scriptId = searchParams.get('scriptId');

  // const accessToken = sessionStorage.getItem('accessToken');

  // useEffect(() => {
  //   if (scriptId) {
  //     dispatch(getScriptLogsThunk({ scriptId: scriptId }));
  //   }
  // }, [scriptId]);

  const scriptData: ScriptInterface = useSelector(
    (state: State) => state.scriptLogs.scriptObject
  );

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
          pageName={scriptData.name}
          scriptData={scriptData}
        />
        <ScriptLogsBody scriptData={scriptData} />
      </ContentWrapper>
    </WrapperBox>
  );
};

export default ScriptLogs;
