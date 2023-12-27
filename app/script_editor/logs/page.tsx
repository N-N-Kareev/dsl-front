'use client';

import { Header } from '@/src/components/Header/Header';
import ScriptLogsBody from '@/src/components/ScriptLogsBody/ScriptLogsBody';
import ScriptLogsSubHeader from '@/src/components/AllSubHeaders/ScriptLogsSubHeader/ScriptLogsSubHeader';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { useState } from 'react';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';

const ScriptLogs = () => {
  const fileName = 'Script “Finanaz putFintable test”';
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [state, setState] = useState(0);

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
