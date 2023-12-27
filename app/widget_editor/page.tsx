'use client';

import { Header } from '@/src/components/Header/Header';
import WidgetEditorSubHeader from '@/src/components/AllSubHeaders/WidgetEditorSubHeader/WidgetEditorSubHeader';
import { ContentWrapper, WrapperBox } from '@/src/styles/muiStyledGlobal';
import { Box, Stack } from '@mui/system';
import { useEffect, useState } from 'react';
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
import { useSearchParams } from 'next/navigation';
import { store } from '@/src/store/store';
import { getWidgetTemlateOne } from '@/src/store/actions/getWidgetTemlateOne';
import { useSelector } from 'react-redux';
import { State } from '@/src/store/initialState';
import { WidgetTemplateOne } from '@/src/store/counter/widgetTemlateOneSlice';
import { useQuery } from 'react-query';
import { getWidgetTemplateById } from '@/src/requests/getWidgetTemplateById';
import { CustomSnackBar } from '@/src/components/CustomSnackBar/CustomSnackBar';
import { updateWidgetTemplateRequest } from '@/src/requests/updateWidgetTemplateRequest';
import { SidebarProcedural } from '@/src/components/SidebarProcedural/SidebarProcedural';

const WidgetEditor = () => {
  const [barOpen, setBarOpen] = useState<boolean>(true);
  const [jsContent, setJsContent] = useState<string>('');
  const [cssContent, setCssContent] = useState<string>('');
  const [htmlContent, setHtmlContent] = useState<string>('');

  const [displaysOption, setDisplaysOption] = useState<boolean>(false);
  const [editorMode, setEditorMode] = useState<string>('HTML');
  const [html, setHtml] = useState(1);
  const [css, setCss] = useState(1);
  const [js, setJs] = useState(1);

  const [name, setName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [cssClass, setCssClass] = useState<string>('');
  const [data, setData] = useState<string>('');
  const [svg, setSvg] = useState<string>('');

  const searchParams = useSearchParams();

  const widgetTemplateId = searchParams.get('widgetTemplateId');

  useEffect(() => {
    store.dispatch(getWidgetTemlateOne(widgetTemplateId));
  }, []);

  const widgetTemplate: WidgetTemplateOne = useSelector(
    (state: State) => state.widgetTemlateOne
  );

  useEffect(() => {
    setHtmlContent(widgetTemplate.html);
    setCssContent(widgetTemplate.css);
    setJsContent(widgetTemplate.js);
    setName(widgetTemplate.name);
    setDescription(widgetTemplate.description);
  }, [widgetTemplate]);

  const [openSnackBar, setOpenSnackBar] = useState<boolean>(true);

  const { error } = useQuery(['dataWidgetTemplate', widgetTemplateId], () =>
    getWidgetTemplateById(widgetTemplateId)
  );

  // const { error: updateWidgetError } = useQuery(
  //   [
  //     'updateWidgetTemplate',
  //     widgetTemplateId,
  //     name,
  //     description,
  //     svg,
  //     htmlContent,
  //     jsContent,
  //     cssContent,
  //     cssClass,
  //     data
  //   ],
  //   () =>
  //     updateWidgetTemplateRequest(
  //       widgetTemplateId,
  //       name,
  //       description,
  //       svg,
  //       htmlContent,
  //       jsContent,
  //       cssContent,
  //       cssClass,
  //       data
  //     )
  // );

  const handleCloseSnackBar = () => {
    setOpenSnackBar(false);
  };

  return (
    <WrapperBox>
      {!!error && openSnackBar && (
        <CustomSnackBar
          title='Error while executing request of widget template'
          handleClose={handleCloseSnackBar}
        />
      )}
      {/* {!!updateWidgetError && openSnackBar && (
        <CustomSnackBar
          title='Error while executing request of update widget template'
          handleClose={handleCloseSnackBar}
        />
      )} */}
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
          name={name}
          setName={setName}
          description={description}
          setDescription={setDescription}
          cssClass={cssClass}
          setCssClass={setCssClass}
          data={data}
          setData={setData}
          displaysOption={displaysOption}
          setDisplaysOption={setDisplaysOption}
          svg={svg}
          setSvg={setSvg}
          html={htmlContent}
          js={jsContent}
          cssContent={cssContent}
          widgetTemplateId={widgetTemplateId}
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
