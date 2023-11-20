'use client';

import { Header } from '@/src/components/Header/Header';
import { SideBar } from '@/src/components/SideBar/SideBar';
import WidgetEditorSubHeader from '@/src/components/WidgetEditorSubHeader/WidgetEditorSubHeader';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { useState } from 'react';

const WidgetEditor = () => {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [displaysOption, setDisplaysOption] = useState<boolean>(false);

  return (
    <WrapperBox>
      <SideBar openBar={openBar} setOpenBar={setOpenBar} />
      <ContentWrapper>
        <Header openSearch={true} setOpenBar={setOpenBar} />
        <WidgetEditorSubHeader
          pageName="Widgets"
          displaysOption={displaysOption}
          setDisplaysOption={setDisplaysOption}
        />
      </ContentWrapper>
    </WrapperBox>
  );
};

export default WidgetEditor;
