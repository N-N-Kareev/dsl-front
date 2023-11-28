'use client';

import { CloudIcon } from '@/public/icons/Cloud.icon';
import { HousesIcon } from '@/public/icons/Houses.icon';
import { Header } from '@/src/components/Header/Header';
import ScriptEditorSubHeader from '@/src/components/ScriptEditorSubHeader/ScriptEditorSubHeader';
import { SideBar } from '@/src/components/SideBar/SideBar';
import {
  ButtonStyled,
  ContentWrapper,
  IconButtonWithoutBackground,
  TitleStyled,
  WrapperBox,
} from '@/src/styles/muiStyledGlobal';
import { Box, Grid, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { FileIcon } from '@/public/icons/File.icon';
import { FolderIcon } from '@/public/icons/Folder.icon';
import { PlusIcon } from '@/public/icons/Plus.icon';
import { DocumentRegularIcon } from '@/public/icons/DocumentRegular.icon';
import { Redactor } from '@/src/components/Redactor/Redactor';
import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';
import TabButton from '@/src/components/CodeEditorLayout/TabButton';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import { SideBarRedactor } from '@/src/components/SideBarRedactor/SideBarRedactor';

const ScriptEditor = () => {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [activeButton, setActiveButton] = useState<string>('Curren Script');
  const [activeButtonTwo, setActiveButtonTwo] =
    useState<string>('Startup Script');

  const [editorMode, setEditorMode] = useState<string>('HTML');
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
              gridTemplateColumns: '1fr 2fr',
            }}
          >
            <Box>
              <SideBarRedactor
                activeButton={activeButton}
                setActiveButton={setActiveButton}
              />
            </Box>
            <Box sx={{ height: '100%' }}>
              <Grid
                sx={{
                  height: '100%',
                  gridTemplateRows: '52px 38px 1fr',
                  display: 'grid',
                }}
              >
                <Stack
                  flexDirection={'row'}
                  sx={{
                    padding: '0 12px',
                    alignItems: 'center',
                  }}
                >
                  {/* <TypographyMontserrat500 fontSize={'16px'}>
                    {'Widget code'}
                  </TypographyMontserrat500> */}
                </Stack>
                <Stack
                  flexDirection={'row'}
                  sx={{
                    height: '34px',
                    padding: '4px 4px 0px 4px',
                    gap: '4px',
                  }}
                >
                  <TabButton
                    IconName="html"
                    TabName="HTML"
                    selected={editorMode === 'HTML' ? true : false}
                    setEditorMode={setEditorMode}
                  />
                  <TabButton
                    IconName="javascript"
                    TabName="JavaScript"
                    selected={editorMode === 'JavaScript' ? true : false}
                    setEditorMode={setEditorMode}
                  />
                  <TabButton
                    IconName="css"
                    TabName="CSS"
                    selected={editorMode === 'CSS' ? true : false}
                    setEditorMode={setEditorMode}
                  />
                  <TabButton
                    TabName="Visualization"
                    selected={editorMode === 'Visualization' ? true : false}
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
                    <CodeMirrorComponent language={editorMode} tiled={false} />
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
