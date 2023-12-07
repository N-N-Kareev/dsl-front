'use client';

import { Header } from '@/src/components/Header/Header';
import ScriptLogsBody from '@/src/components/ScriptLogsBody/ScriptLogsBody';
import ScriptLogsSubHeader from '@/src/components/AllSubHeaders/ScriptLogsSubHeader/ScriptLogsSubHeader';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { useState } from 'react';

const ScriptLogs = () => {
  const [fileName, setFileName] = useState('Script “Finanaz putFintable test”');
  const [openBar, setOpenBar] = useState<boolean>(true);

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
        <ScriptLogsSubHeader pageName={fileName} />
        <ScriptLogsBody />
      </ContentWrapper>
    </WrapperBox>
  );
};

export default ScriptLogs;
////
