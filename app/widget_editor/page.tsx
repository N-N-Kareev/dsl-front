'use client';

import { Header } from '@/src/components/Header/Header';
import { SideBar } from '@/src/components/SideBar/SideBar';
import WidgetEditorSubHeader from '@/src/components/AllSubHeaders/WidgetEditorSubHeader/WidgetEditorSubHeader';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Box, Stack } from '@mui/system';
import { useState } from 'react';
import { Grid } from '@mui/material';
import { TypographyMontserrat500 } from '@/src/styles/muiEditorStyles';
import TabButton from '@/src/components/CodeEditorLayout/TabButton';
import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';
import { SideBarRedactor } from '@/src/components/SideBarRedactor/SideBarRedactor';
import CodeMirrorComponentTiled from '@/src/components/CodeMirror/CodeMirrorComponentTiled';
import TabSign from '@/src/components/CodeEditorLayout/TabSign';

const WidgetEditor = () => {
  const [openBar, setOpenBar] = useState<boolean>(true);
<<<<<<< HEAD
  const [jsContent, setJsContent] = useState<string>("");
=======
  const [jsContent, setJsContent] = useState<string>('');
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
  const [cssContent, setCssContent] = useState<string>(`.testClass {
    color: white;
    padding: 10px;
    border: 1px solid white;
    border-radius: 10px;
  }`);
  const [htmlContent, setHtmlContent] = useState<string>(
<<<<<<< HEAD
    `<div class='testClass'>Test and Test!</div>`
  );

  const [displaysOption, setDisplaysOption] = useState<boolean>(false);
  const [editorMode, setEditorMode] = useState<string>("HTML");
=======
    `<div class='testClass'>Test and Test!</div>`,
  );

  const [displaysOption, setDisplaysOption] = useState<boolean>(false);
  const [editorMode, setEditorMode] = useState<string>('HTML');
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911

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
          <Box
            sx={{
<<<<<<< HEAD
              display: "flex",
              justifyContent: "left",
              margin: "0 40px 40px 40px",
              width: "calc(100% - 80px)",
              height: "100%",

              overflow: "hidden",
=======
              display: 'flex',
              justifyContent: 'left',
              margin: '0 40px 40px 40px',
              width: 'calc(100% - 80px)',
              height: '100%',

              overflow: 'hidden',
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
            }}
          >
            <Grid
              sx={{
<<<<<<< HEAD
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                width: "100%",
                gap: "14px",
=======
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                width: '100%',
                gap: '14px',
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
              }}
            >
              <Grid
                sx={{
<<<<<<< HEAD
                  display: "grid",
                  gridTemplateRows: "1fr 1fr",
=======
                  display: 'grid',
                  gridTemplateRows: '1fr 1fr',
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                  // gap: "14px",
                }}
              >
                <Grid
                  sx={{
<<<<<<< HEAD
                    display: "grid",
                    gridTemplateRows: "34px 1fr",
                    width: "100%",
                    height: "96.5%",
                    gap: "4px",
                  }}
                >
                  <Stack flexDirection={"row"} gap={"2px"}>
                    <TabButton
                      IconName={"html"}
=======
                    display: 'grid',
                    gridTemplateRows: '34px 1fr',
                    width: '100%',
                    height: '96.5%',
                    gap: '4px',
                  }}
                >
                  <Stack flexDirection={'row'} gap={'2px'}>
                    <TabButton
                      IconName={'html'}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                      TabName="File"
                      selected={false}
                      fileMode
                      useInTile
                    />
                    <TabButton
<<<<<<< HEAD
                      IconName={"html"}
=======
                      IconName={'html'}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                      TabName="File"
                      selected={false}
                      fileMode
                      useInTile
                    />
                  </Stack>
                  <CodeMirrorComponentTiled
<<<<<<< HEAD
                    language={"HTML"}
=======
                    language={'HTML'}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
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
<<<<<<< HEAD
                    display: "grid",
                    gridTemplateRows: "34px 1fr",
                    width: "100%",
                    height: "96.5%",
                    gap: "4px",
                  }}
                >
                  <Stack flexDirection={"row"} gap={"2px"}>
                    <TabButton
                      IconName={"css"}
=======
                    display: 'grid',
                    gridTemplateRows: '34px 1fr',
                    width: '100%',
                    height: '96.5%',
                    gap: '4px',
                  }}
                >
                  <Stack flexDirection={'row'} gap={'2px'}>
                    <TabButton
                      IconName={'css'}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                      TabName="File"
                      selected={false}
                      fileMode
                      useInTile
                    />
                    <TabButton
<<<<<<< HEAD
                      IconName={"css"}
=======
                      IconName={'css'}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                      TabName="File"
                      selected={false}
                      fileMode
                      useInTile
                    />
                  </Stack>

                  <CodeMirrorComponentTiled
<<<<<<< HEAD
                    language={"CSS"}
=======
                    language={'CSS'}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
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
<<<<<<< HEAD
                  display: "grid",
                  gridTemplateRows: "1fr 1fr",
=======
                  display: 'grid',
                  gridTemplateRows: '1fr 1fr',
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                  // gap: "14px",
                }}
              >
                <Grid
                  sx={{
<<<<<<< HEAD
                    display: "grid",
                    gridTemplateRows: "34px 1fr",
                    width: "100%",
                    height: "96.5%",
                    gap: "4px",
                  }}
                >
                  <Stack flexDirection={"row"} gap={"2px"}>
                    <TabButton
                      IconName={"javascript"}
=======
                    display: 'grid',
                    gridTemplateRows: '34px 1fr',
                    width: '100%',
                    height: '96.5%',
                    gap: '4px',
                  }}
                >
                  <Stack flexDirection={'row'} gap={'2px'}>
                    <TabButton
                      IconName={'javascript'}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                      TabName="File"
                      selected={false}
                      fileMode
                      useInTile
                    />
                    <TabButton
<<<<<<< HEAD
                      IconName={"javascript"}
=======
                      IconName={'javascript'}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                      TabName="File"
                      selected={false}
                      fileMode
                      useInTile
                    />
                  </Stack>

                  <CodeMirrorComponentTiled
<<<<<<< HEAD
                    language={"JavaScript"}
=======
                    language={'JavaScript'}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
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
<<<<<<< HEAD
                    display: "grid",
                    gridTemplateRows: "34px 1fr",
                    width: "100%",
                    height: "96.5%",
                    gap: "4px",
                  }}
                >
                  <Stack flexDirection={"row"}>
                    {" "}
                    <TabSign TabName="Visualization" useInTile />
                  </Stack>
                  <Stack
                    flexDirection={"row"}
                    sx={{
                      backgroundColor: "#10161C80",
                      borderRadius: "6px",
                      overflow: "hidden",
=======
                    display: 'grid',
                    gridTemplateRows: '34px 1fr',
                    width: '100%',
                    height: '96.5%',
                    gap: '4px',
                  }}
                >
                  <Stack flexDirection={'row'}>
                    {' '}
                    <TabSign TabName="Visualization" useInTile />
                  </Stack>
                  <Stack
                    flexDirection={'row'}
                    sx={{
                      backgroundColor: '#10161C80',
                      borderRadius: '6px',
                      overflow: 'hidden',
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                      // alignItems: "center",
                      // justifyContent: "center",
                    }}
                  >
                    <Box
                      dangerouslySetInnerHTML={{
                        __html: `<script>${jsContent}</script><style>${cssContent}</style>${htmlContent}`,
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
<<<<<<< HEAD
              display: "flex",
              justifyContent: "left",
              margin: "0 40px 40px 40px",
              backgroundColor: "#10161C80",
              borderRadius: "6px",
              width: "calc(100% - 80px)",
              height: "100%",
              overflow: "hidden",
=======
              display: 'flex',
              justifyContent: 'left',
              margin: '0 40px 40px 40px',
              backgroundColor: '#10161C80',
              borderRadius: '6px',
              width: 'calc(100% - 80px)',
              height: '100%',
              overflow: 'hidden',
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
            }}
          >
            <Grid
              sx={{
<<<<<<< HEAD
                display: "inline-grid",
                width: "100%",
                gridTemplateColumns: "1fr 5fr",
=======
                display: 'inline-grid',
                width: '100%',
                gridTemplateColumns: '1fr 5fr',
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
              }}
            >
              <Box>
                <SideBarRedactor title="Widget code" />
              </Box>
<<<<<<< HEAD
              <Box sx={{ height: "100%" }}>
                <Grid
                  sx={{
                    height: "100%",
                    gridTemplateRows: "52px 38px 1fr",
                    display: "grid",
                  }}
                >
                  <Stack
                    flexDirection={"row"}
                    sx={{
                      padding: "0 12px",
                      alignItems: "center",
                    }}
                  ></Stack>
                  <Stack
                    flexDirection={"row"}
                    sx={{
                      height: "34px",
                      padding: "4px 4px 0px 4px",
                      gap: "4px",
=======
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
                  ></Stack>
                  <Stack
                    flexDirection={'row'}
                    sx={{
                      height: '34px',
                      padding: '4px 4px 0px 4px',
                      gap: '4px',
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                    }}
                  >
                    <TabButton
                      IconName="html"
                      TabName="HTML"
<<<<<<< HEAD
                      selected={editorMode === "HTML" ? true : false}
=======
                      selected={editorMode === 'HTML' ? true : false}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                      setEditorMode={setEditorMode}
                    />
                    <TabButton
                      IconName="javascript"
                      TabName="JavaScript"
<<<<<<< HEAD
                      selected={editorMode === "JavaScript" ? true : false}
=======
                      selected={editorMode === 'JavaScript' ? true : false}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                      setEditorMode={setEditorMode}
                    />
                    <TabButton
                      IconName="css"
                      TabName="CSS"
<<<<<<< HEAD
                      selected={editorMode === "CSS" ? true : false}
=======
                      selected={editorMode === 'CSS' ? true : false}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                      setEditorMode={setEditorMode}
                    />
                    <TabButton
                      TabName="Visualization"
<<<<<<< HEAD
                      selected={editorMode === "Visualization" ? true : false}
=======
                      selected={editorMode === 'Visualization' ? true : false}
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                      setEditorMode={setEditorMode}
                    />
                  </Stack>
                  <Stack
                    sx={{
<<<<<<< HEAD
                      borderTop: "1px solid #FFFFFF26",
                      width: "calc(100% - 40px)",
                      padding: "20px",
=======
                      borderTop: '1px solid #FFFFFF26',
                      width: 'calc(100% - 40px)',
                      padding: '20px',
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
                    }}
                  >
                    <Box
                      sx={{
<<<<<<< HEAD
                        width: "100%",
                        height: "100%",
                        backgroundColor: "#10161C",
                        borderRadius: "6px",
=======
                        width: '100%',
                        height: '100%',
                        backgroundColor: '#10161C',
                        borderRadius: '6px',
>>>>>>> 0bef5393fb94a24cfe74a06c42e14954aa3a5911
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
