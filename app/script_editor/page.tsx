'use client';

import EditorExplorer from '@/src/components/EditorExplorer/EditorExplorer';
import { Header } from '@/src/components/Header/Header';
import ScriptEditorSubHeader from '@/src/components/ScriptEditorSubHeader/ScriptEditorSubHeader';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { EditorWrapper } from '@/src/styles/scriptEditorStyles';
import { Grid } from '@mui/material';

const ScriptEditor = () => {
  return (
    <WrapperBox>
      <SideBar />
      <ContentWrapper>
        <Header />
        <ScriptEditorSubHeader pageName="Create new script" />
        <EditorWrapper>
          <Grid container spacing={0}>
            <Grid item>
              <EditorExplorer />
            </Grid>
            <Grid item>right</Grid>
          </Grid>
        </EditorWrapper>
      </ContentWrapper>
    </WrapperBox>
  );
};

export default ScriptEditor;
