'use client';

import { Header } from '@/src/components/Header/Header';
import ScriptEditorSubHeader from '@/src/components/AllSubHeaders/ScriptEditorSubHeader/ScriptEditorSubHeader';
import { SideBar } from '@/src/components/SideBar/SideBar';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Box, Grid, Stack } from '@mui/material';
import { useState } from 'react';
import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';
import TabButton from '@/src/components/CodeEditorLayout/TabButton';
import { SideBarRedactor } from '@/src/components/SideBarRedactor/SideBarRedactor';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import CodeMirrorScriptComponent from '@/src/components/CodeMirror/CodeMirrorScriptComponent';

const ScriptEditor = () => {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [editorMode, setEditorMode] = useState<string>('Startup Script');
  const [jsContent, setJsContent] = useState<string>('');

  return (
    <WrapperBox>
      <SideBar openBar={openBar} setOpenBar={setOpenBar} />
      <ContentWrapper>
        <Header openSearch={true} setOpenBar={setOpenBar} />
        <ScriptEditorSubHeader pageName="Create new script" />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'left',
            margin: '0 40px 40px 40px',
            backgroundColor: '#10161C80',
            borderRadius: '6px',
            width: 'calc(100% - 80px)',
            height: '100%',

            overflow: 'hidden',
          }}
        >
          <Grid
            sx={{
              display: 'inline-grid',
              width: '100%',
              gridTemplateColumns: '1fr 4fr',
            }}
          >
            <SideBarRedactor title="Script source code" />
            <Box sx={{ height: '100%', width: '100%' }}>
              <Grid
                sx={{
                  width: '100%',
                  height: '100%',
                  gridTemplateRows: '52px 38px 1fr',
                  display: 'grid',
                }}
              >
                <Stack
                  flexDirection={'row'}
                  sx={{
                    alignItems: 'center',
                  }}
                ></Stack>
                <Stack
                  flexDirection={'row'}
                  sx={{
                    height: '34px',
                    padding: '4px 4px 0px 4px',
                    gap: '4px',
                  }}
                >
                  <TabButton
                    IconName="file"
                    TabName="Startup Script"
                    selected={editorMode === 'Startup Script' ? true : false}
                    setEditorMode={setEditorMode}
                  />
                  <TabButton
                    IconName=""
                    TabName="No errors"
                    selected={editorMode === 'No errors' ? true : false}
                    setEditorMode={setEditorMode}
                  />
                </Stack>
                <Stack
                  sx={{
                    borderTop: '1px solid #FFFFFF26',
                    width: 'calc(100% - 40px)',
                    padding: '20px',
                  }}
                >
                  <Box
                    sx={{
                      width: '100%',
                      height: '100%',
                      backgroundColor: '#10161C',
                      borderRadius: '6px',
                    }}
                  >
                    <CodeMirrorScriptComponent
                      jsContent={jsContent}
                      setJsContent={setJsContent}
                    />
                  </Box>
                </Stack>
              </Grid>
            </Box>
          </Grid>
        </Box>
      </ContentWrapper>
    </WrapperBox>
  );
};

export default ScriptEditor;
