'use client';

import { Header } from '@/src/components/Header/Header';
import ScriptEditorSubHeader from '@/src/components/ScriptEditorSubHeader/ScriptEditorSubHeader';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';

const ScriptEditor = () => {
  return (
    <WrapperBox>
      <SideBar />
      <ContentWrapper>
        <Header openSearch={true} />
        <ScriptEditorSubHeader pageName="Create new script" />
      </ContentWrapper>
    </WrapperBox>
  );
};

export default ScriptEditor;
