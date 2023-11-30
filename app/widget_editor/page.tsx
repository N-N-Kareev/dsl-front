'use client';

import { Header } from '@/src/components/Header/Header';
import { SideBar } from '@/src/components/SideBar/SideBar';
import WidgetEditorSubHeader from '@/src/components/WidgetEditorSubHeader/WidgetEditorSubHeader';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Box, Stack } from '@mui/system';
import { useState } from 'react';
import { Grid } from '@mui/material';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import TabButton from '@/src/components/CodeEditorLayout/TabButton';
import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';
import { SideBarRedactor } from '@/src/components/SideBarRedactor/SideBarRedactor';
import { TileWidgets } from '@/src/components/TileWidgets/TileWidgets';
import CodeMirrorComponentTiled from '@/src/components/CodeMirror/CodeMirrorComponentTiled';

const WidgetEditor = () => {
  const [openBar, setOpenBar] = useState<boolean>(true);
  // const [jsContent, setJsContent] = useState<string>('');
  // const [cssContent, setCssContent] = useState<string>('');
  // const [htmlContent, setHtmlContent] = useState<string>('');

  const [activeButton, setActiveButton] = useState<string>('Current Script');
  const [displaysOption, setDisplaysOption] = useState<boolean>(false);
  const [editorMode, setEditorMode] = useState<string>('HTML');

  const [nothing, setNothing] = useState<string>('nothing');

  return (
    <WrapperBox>
      <SideBar openBar={openBar} setOpenBar={setOpenBar} />
      <ContentWrapper>
        <Header openSearch={false} setOpenBar={setOpenBar} />
        <WidgetEditorSubHeader
          pageName="Widgets"
          displaysOption={displaysOption}
          setDisplaysOption={setDisplaysOption}
        />
        {displaysOption ? (
          // <TileWidgets
          //   jsContent={jsContent}
          //   cssContent={cssContent}
          //   htmlContent={htmlContent}
          //   setJsContent={setJsContent}
          //   setCssContent={setCssContent}
          //   setHtmlContent={setHtmlContent}
          // />
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'left',
              margin: '0 40px 40px 40px',
              width: 'calc(100% - 80px)',
              height: '100%',

              overflow: 'hidden',
            }}
          >
            <Grid
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                width: '100%',
                gap: '14px',
              }}
            >
              <Grid
                sx={{
                  display: 'grid',
                  gridTemplateRows: '1fr 1fr',
                  gap: '14px',
                }}
              >
                <Grid
                  sx={{
                    display: 'grid',
                    gridTemplateRows: '34px 1fr',
                    backgroundColor: '#10161C80',
                    width: '100%',
                    height: '100%',
                    borderRadius: '6px',
                    overflow: 'hidden',
                    gap: '4px',
                  }}
                >
                  <CodeMirrorComponentTiled
                    setNothing={setNothing}
                    language={'HTML'}
                    IconName={'html'}
                  />
                </Grid>
                <Grid
                  sx={{
                    backgroundColor: '#10161C80',
                    width: '100%',
                    height: '100%',
                    borderRadius: '6px',
                  }}
                >
                  <CodeMirrorComponentTiled
                    setNothing={setNothing}
                    language={'CSS'}
                    IconName={'css'}
                  />
                </Grid>
              </Grid>
              <Grid
                sx={{
                  display: 'grid',
                  gridTemplateRows: '1fr 1fr',
                  gap: '14px',
                }}
              >
                <Grid
                  sx={{
                    backgroundColor: '#10161C80',
                    width: '100%',
                    height: '100%',
                    borderRadius: '6px',
                  }}
                >
                  <CodeMirrorComponentTiled
                    setNothing={setNothing}
                    language={'JavaScript'}
                    IconName={'javascript'}
                  />
                </Grid>
                <Grid
                  sx={{
                    backgroundColor: '#10161C80',
                    width: '100%',
                    height: '100%',
                    borderRadius: '6px',
                  }}
                ></Grid>
              </Grid>
            </Grid>
          </Box>
        ) : (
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
                    <TypographyMontserrat500 fontSize={'16px'}>
                      {'Widget code'}
                    </TypographyMontserrat500>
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
                      <CodeMirrorComponent
                        language={editorMode}
                        tiled={false}
                      />
                    </Box>
                  </Stack>
                </Grid>
              </Box>
            </Grid>
          </Box>
        )}
      </ContentWrapper>
    </WrapperBox>
  );
};

export default WidgetEditor;
