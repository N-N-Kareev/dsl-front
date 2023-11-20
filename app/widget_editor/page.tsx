'use client';

import { Header } from '@/src/components/Header/Header';
import { SideBar } from '@/src/components/SideBar/SideBar';
import WidgetEditorSubHeader from '@/src/components/WidgetEditorSubHeader/WidgetEditorSubHeader';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { useState } from 'react';

const WidgetEditor = () => {
  const [openBar, setOpenBar] = useState<boolean>(true);

  return (
    <WrapperBox>
      <SideBar openBar={openBar} setOpenBar={setOpenBar} />
      <ContentWrapper>
        <Header openSearch={true} setOpenBar={setOpenBar} />
        <WidgetEditorSubHeader pageName="Create new widget" />
      </ContentWrapper>
    </WrapperBox>
  );
};

export default WidgetEditor;
