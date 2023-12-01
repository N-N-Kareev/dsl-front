'use client';

import { Header } from '@/src/components/Header/Header';
import PageSubHeader from '@/src/components/AllSubHeaders/PageSubHeader/PageSubHeader';
import ScriptsLibrarySubHeader from '@/src/components/AllSubHeaders/ScriptsLibrarySubHeader/ScriptsLibrarySubHeader';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { useState } from 'react';

const ScriptsLibrary = () => {
  const [openBar, setOpenBar] = useState<boolean>(true);

  return (
    <WrapperBox>
      <SideBar openBar={openBar} setOpenBar={setOpenBar} />
      <ContentWrapper>
        <Header openSearch={true} setOpenBar={setOpenBar} useDepartmentMenu />
        <ScriptsLibrarySubHeader pageName={'Scripts Library'} />
      </ContentWrapper>
    </WrapperBox>
  );
};

export default ScriptsLibrary;
