'use client';

import { Header } from '@/src/components/Header/Header';
import ScriptLogsBody from '@/src/components/ScriptLogsBody/ScriptLogsBody';
import ScriptLogsSubHeader from '@/src/components/AllSubHeaders/ScriptLogsSubHeader/ScriptLogsSubHeader';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { useState } from 'react';

const ScriptLogs = () => {
  const fileName = 'Script “Finanaz putFintable test”';
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [state, setState] = useState(0);

  return (
    <WrapperBox>
      <SideBar
        openBar={openBar}
        setOpenBar={setOpenBar}
      />
      <ContentWrapper sx={{ paddingLeft: '30px', paddingRight: '30px' }}>
        <Header
          openSearch={true}
          setOpenBar={setOpenBar}
        />
        <ScriptLogsSubHeader
          pageName={fileName}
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
