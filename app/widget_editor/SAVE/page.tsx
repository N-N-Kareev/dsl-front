'use client';

import { Header } from '@/src/components/Header/Header';
import { SideBar } from '@/src/components/SideBar/SideBar';
import WidgetEditorSubHeader from '@/src/components/WidgetEditorSubHeader/WidgetEditorSubHeader';
import {
  ButtonStyled,
  ContentWrapper,
  TitleStyled,
  WrapperBox,
} from '@/src/styles/muiStyledGlobal';
import { Box } from '@mui/system';
import { useState } from 'react';
import HtmlIcon from '@/public/icons/widgetEditor/Html.icon';
import JavascriptIcon from '@/public/icons/widgetEditor/Javascript.icon';
import CssIcon from '@/public/icons/widgetEditor/Css.icon';
import { TileWidgets } from '@/src/components/TileWidgets/TileWidgets';
// import { RedactorWidgets } from '@/src/components/RedactorWidgets/RedactorWidgets';
import { SideBarRedactor } from '@/src/components/SideBarRedactor/SideBarRedactor';
import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';

const WidgetEditor = () => {
  const [openBar, setOpenBar] = useState<boolean>(true);
  const [jsContent, setJsContent] = useState<string>('');
  const [cssContent, setCssContent] = useState<string>('');
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [editorMode, setEditorMode] = useState<string>('HTML');
  const [displaysOption, setDisplaysOption] = useState<boolean>(false);
  const [activeButton, setActiveButton] = useState<string>('Current Script');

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
        {displaysOption ? (
          <TileWidgets
            jsContent={jsContent}
            cssContent={cssContent}
            htmlContent={htmlContent}
            setJsContent={setJsContent}
            setCssContent={setCssContent}
            setHtmlContent={setHtmlContent}
          />
        ) : (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              margin: '0 40px 40px 40px',
              // backgroundColor: 'rgba(16, 22, 28, 0.5)',
              backgroundColor: 'green',
              borderRadius: '6px',
              width: 'calc(100% - 80px)',
              height: '100%',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                height: '100%',
                backgroundColor: 'purple',
              }}
            >
              <SideBarRedactor
                activeButton={activeButton}
                setActiveButton={setActiveButton}
              />
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '5px',
                  width: '100%',
                  marginTop: '0px',
                  backgroundColor: 'blue',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'start',
                    alignItems: 'center',
                    gap: '4px',
                    paddingLeft: '10px',
                    width: '100%',
                    backgroundColor: 'yellow',
                  }}
                >
                  <ButtonStyled
                    sx={{
                      gap: '7px',
                      backgroundColor:
                        editorMode === 'HTML'
                          ? '#547FFF'
                          : 'rgba(16, 22, 28, 1)',
                    }}
                    onClick={() => setEditorMode('HTML')}
                  >
                    <HtmlIcon />
                    <TitleStyled>HTML</TitleStyled>
                  </ButtonStyled>
                  <ButtonStyled
                    sx={{
                      gap: '7px',
                      backgroundColor:
                        editorMode === 'JavaScript'
                          ? '#547FFF'
                          : 'rgba(16, 22, 28, 1)',
                    }}
                    onClick={() => setEditorMode('JavaScript')}
                  >
                    <JavascriptIcon />
                    <TitleStyled>JavaScript</TitleStyled>
                  </ButtonStyled>
                  <ButtonStyled
                    sx={{
                      gap: '7px',
                      backgroundColor:
                        editorMode === 'CSS'
                          ? '#547FFF'
                          : 'rgba(16, 22, 28, 1)',
                    }}
                    onClick={() => setEditorMode('CSS')}
                  >
                    <CssIcon />
                    <TitleStyled>CSS</TitleStyled>
                  </ButtonStyled>
                  <ButtonStyled
                    sx={{
                      gap: '7px',
                      backgroundColor:
                        editorMode === 'Visualization'
                          ? '#547FFF'
                          : 'rgba(16, 22, 28, 1)',
                    }}
                    onClick={() => setEditorMode('Visualization')}
                  >
                    <TitleStyled>Visualization</TitleStyled>
                  </ButtonStyled>
                </Box>
                <Box
                  sx={{
                    width: 'calc(100% - 29px)',
                    height: 'calc(100% - 29px)',
                    borderTop: '1px solid rgba(255, 255, 255, 0.15)',
                    padding: '14px',
                    backgroundColor: 'red',
                  }}
                >
                  <Box
                    sx={{
                      width: '100%',
                      height: 'calc(100% - 10px)',
                      // backgroundColor: '#10161C',
                      backgroundColor: 'red',
                      borderRadius: '6px',
                      marginBottom: '-50px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      padding: '-10px 0',
                    }}
                  >
                    {/* {editorMode === 'Visualization' && (
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          width: '100%',
                          height: '655px',
                          borderRadius: '6px',
                          backgroundColor: 'rgba(16, 22, 28, 1)',
                        }}
                      >
                        <Box
                          dangerouslySetInnerHTML={{
                            __html: `<script>${jsContent}</script><style>${cssContent}</style>${htmlContent}`,
                          }}
                        />
                      </Box>
                    )}
                    {editorMode === 'HTML' && (
                      // <RedactorWidgets
                      //   tile={false}
                      //   language="html"
                      //   openBar={openBar}
                      //   value={htmlContent}
                      //   setContent={setHtmlContent}
                      // />
                      <CodeMirrorComponent language="html" />
                    )}
                    {editorMode === 'JavaScript' && (
                      // <RedactorWidgets
                      //   tile={false}
                      //   openBar={openBar}
                      //   value={jsContent}
                      //   language="javascript"
                      //   setContent={setJsContent}
                      // />
                      <CodeMirrorComponent language="javascript" />
                    )}
                    {editorMode === 'CSS' && (
                      // <RedactorWidgets
                      //   tile={false}
                      //   language="css"
                      //   openBar={openBar}
                      //   value={cssContent}
                      //   setContent={setCssContent}
                      // />
                      <CodeMirrorComponent language="css" />
                    )} */}
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        )}
      </ContentWrapper>
    </WrapperBox>
  );
};

export default WidgetEditor;
