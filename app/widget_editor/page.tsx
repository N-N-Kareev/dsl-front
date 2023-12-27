'use client';

import { Header } from '@/src/components/Header/Header';
import WidgetEditorSubHeader from '@/src/components/AllSubHeaders/WidgetEditorSubHeader/WidgetEditorSubHeader';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Box, Stack } from '@mui/system';
import { useState } from 'react';
import { Grid } from '@mui/material';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';
import { SideBarRedactor } from '@/src/components/SideBarRedactor/SideBarRedactor';
import CodeMirrorComponentTiled from '@/src/components/CodeMirror/CodeMirrorComponentTiled';
import TabSign from '@/src/components/CodeEditorLayout/TabSign';
import CssIcon from '@/public/icons/widgetEditor/Css.icon';
import HtmlIcon from '@/public/icons/widgetEditor/Html.icon';
import JavascriptIcon from '@/public/icons/widgetEditor/Javascript.icon';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';

const WidgetEditor = () => {
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [jsContent, setJsContent] = useState<string>('');
  const [cssContent, setCssContent] = useState<string>(`.testClass {
    color: white;
    padding: 10px;
    border: 1px solid white;
    border-radius: 10px;
  }`);
  const [htmlContent, setHtmlContent] = useState<string>(
    `<div class='testClass'>Test and Test!</div>`
  );

  const [displaysOption, setDisplaysOption] = useState<boolean>(false);
  const [editorMode, setEditorMode] = useState<string>('HTML');
  const [html, setHtml] = useState(1);
  const [css, setCss] = useState(1);
  const [js, setJs] = useState(1);
  return (
    <WrapperBox>
      <SidebarProcedural
        barOpen={barOpen}
        setBarOpen={setBarOpen}
      />
      <ContentWrapper>
        <Header
          openSearch={false}
          setBarOpen={setBarOpen}
        />
        <WidgetEditorSubHeader
          pageName='Widgets'
          displaysOption={displaysOption}
          setDisplaysOption={setDisplaysOption}
        />
        {displaysOption ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'left',
              margin: '0 40px 40px 40px',
              width: 'calc(100% - 80px)',
              height: '100%',

              overflow: 'hidden'
            }}
          >
            <Grid
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                width: '100%',
                gap: '14px'
              }}
            >
              <Grid
                sx={{
                  display: 'grid',
                  gridTemplateRows: '1fr 1fr'
                }}
              >
                <Grid
                  sx={{
                    display: 'grid',
                    gridTemplateRows: '34px 1fr',
                    width: '100%',
                    height: '96.5%',
                    gap: '4px'
                  }}
                >
                  <Stack
                    flexDirection={'row'}
                    gap={'2px'}
                  >
                    <TabMUIButton
                      selected={html === 1}
                      onClick={() => setHtml(1)}
                    >
                      <HtmlIcon />
                      <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                        Script 1
                      </TypographyMontserrat500>
                    </TabMUIButton>
                    <TabMUIButton
                      selected={html === 2}
                      onClick={() => setHtml(2)}
                    >
                      <HtmlIcon />
                      <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                        Script 2
                      </TypographyMontserrat500>
                    </TabMUIButton>
                    <TabMUIButton
                      selected={html === 3}
                      onClick={() => setHtml(3)}
                    >
                      <HtmlIcon />
                      <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                        Script 3
                      </TypographyMontserrat500>
                    </TabMUIButton>
                  </Stack>
                  <CodeMirrorComponentTiled
                    language={'HTML'}
                    setJsContent={setJsContent}
                    setCssContent={setCssContent}
                    setHtmlContent={setHtmlContent}
                    jsContent={jsContent}
                    cssContent={cssContent}
                    htmlContent={htmlContent}
                  />
                </Grid>
                <Grid
                  sx={{
                    display: 'grid',
                    gridTemplateRows: '34px 1fr',
                    width: '100%',
                    height: '96.5%',
                    gap: '4px'
                  }}
                >
                  <Stack
                    flexDirection={'row'}
                    gap={'2px'}
                  >
                    <TabMUIButton
                      selected={css === 1}
                      onClick={() => setCss(1)}
                    >
                      <CssIcon />
                      <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                        Script 1
                      </TypographyMontserrat500>
                    </TabMUIButton>
                    <TabMUIButton
                      selected={css === 2}
                      onClick={() => setCss(2)}
                    >
                      <CssIcon />
                      <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                        Script 2
                      </TypographyMontserrat500>
                    </TabMUIButton>
                  </Stack>

                  <CodeMirrorComponentTiled
                    language={'CSS'}
                    setJsContent={setJsContent}
                    setCssContent={setCssContent}
                    setHtmlContent={setHtmlContent}
                    jsContent={jsContent}
                    cssContent={cssContent}
                    htmlContent={htmlContent}
                  />
                </Grid>
              </Grid>
              <Grid
                sx={{
                  display: 'grid',
                  gridTemplateRows: '1fr 1fr'
                }}
              >
                <Grid
                  sx={{
                    display: 'grid',
                    gridTemplateRows: '34px 1fr',
                    width: '100%',
                    height: '96.5%',
                    gap: '4px'
                  }}
                >
                  <Stack
                    flexDirection={'row'}
                    gap={'2px'}
                  >
                    <TabMUIButton
                      selected={js === 1}
                      onClick={() => setJs(1)}
                    >
                      <CssIcon />
                      <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                        Script 1
                      </TypographyMontserrat500>
                    </TabMUIButton>
                    <TabMUIButton
                      selected={js === 2}
                      onClick={() => setJs(2)}
                    >
                      <CssIcon />
                      <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                        Script 2
                      </TypographyMontserrat500>
                    </TabMUIButton>
                  </Stack>

                  <CodeMirrorComponentTiled
                    language={'JavaScript'}
                    setJsContent={setJsContent}
                    setCssContent={setCssContent}
                    setHtmlContent={setHtmlContent}
                    jsContent={jsContent}
                    cssContent={cssContent}
                    htmlContent={htmlContent}
                  />
                </Grid>
                <Grid
                  sx={{
                    display: 'grid',
                    gridTemplateRows: '34px 1fr',
                    width: '100%',
                    height: '96.5%',
                    gap: '4px'
                  }}
                >
                  <Stack flexDirection={'row'}>
                    <TabSign
                      TabName='Visualization'
                      useInTile
                    />
                  </Stack>
                  <Stack
                    flexDirection={'row'}
                    sx={{
                      backgroundColor: '#10161C80',
                      borderRadius: '6px',
                      overflow: 'hidden'
                    }}
                  >
                    <Box
                      dangerouslySetInnerHTML={{
                        __html: `<script>${jsContent}</script><style>${cssContent}</style>${htmlContent}`
                      }}
                    />
                  </Stack>
                </Grid>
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
              overflow: 'hidden'
            }}
          >
            <Grid
              sx={{
                display: 'inline-grid',
                width: '100%',
                gridTemplateColumns: '1fr 5fr'
              }}
            >
              <Box>
                <SideBarRedactor title='Widget code' />
              </Box>
              <Box sx={{ height: '100%' }}>
                <Grid
                  sx={{
                    height: '100%',
                    gridTemplateRows: '52px 38px 1fr',
                    display: 'grid'
                  }}
                >
                  <Stack
                    flexDirection={'row'}
                    sx={{
                      padding: '0 12px',
                      alignItems: 'center'
                    }}
                  ></Stack>
                  <Stack
                    flexDirection={'row'}
                    sx={{
                      height: '34px',
                      padding: '4px 4px 0px 4px',
                      gap: '4px'
                    }}
                  >
                    <TabMUIButton
                      selected={editorMode === 'HTML'}
                      onClick={() => setEditorMode('HTML')}
                    >
                      <HtmlIcon />
                      <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                        HTML
                      </TypographyMontserrat500>
                    </TabMUIButton>

                    <TabMUIButton
                      selected={editorMode === 'JavaScript'}
                      onClick={() => setEditorMode('JavaScript')}
                    >
                      <JavascriptIcon />
                      <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                        JavaScript
                      </TypographyMontserrat500>
                    </TabMUIButton>
                    <TabMUIButton
                      selected={editorMode === 'CSS'}
                      onClick={() => setEditorMode('CSS')}
                    >
                      <CssIcon />
                      <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                        CSS
                      </TypographyMontserrat500>
                    </TabMUIButton>
                    <TabMUIButton
                      selected={editorMode === 'Visualization'}
                      onClick={() => setEditorMode('Visualization')}
                    >
                      <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                        Visualization
                      </TypographyMontserrat500>
                    </TabMUIButton>
                  </Stack>
                  <Stack
                    sx={{
                      borderTop: '1px solid #FFFFFF26',
                      width: 'calc(100% - 40px)',
                      padding: '20px'
                    }}
                  >
                    <Box
                      sx={{
                        width: '100%',
                        height: '100%',
                        backgroundColor: '#10161C',
                        borderRadius: '6px'
                      }}
                    >
                      <CodeMirrorComponent
                        language={editorMode}
                        tiled={false}
                        setJsContent={setJsContent}
                        setCssContent={setCssContent}
                        setHtmlContent={setHtmlContent}
                        jsContent={jsContent}
                        cssContent={cssContent}
                        htmlContent={htmlContent}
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
