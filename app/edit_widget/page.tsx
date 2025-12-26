'use client';

import MappingEditor from '@/app/edit_widget/components/MappingEditor';
import CssIcon from '@/public/icons/widgetEditor/Css.icon';
import HtmlIcon from '@/public/icons/widgetEditor/Html.icon';
import JavascriptIcon from '@/public/icons/widgetEditor/Javascript.icon';
import { INode } from '@/src/components';
import WidgetEditorSubHeader from '@/src/components/AllSubHeaders/WidgetEditorSubHeader/WidgetEditorSubHeader';
import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';
import { SideBarRedactor } from '@/src/components/SideBarRedactor/SideBarRedactor';
import WidgetSettingsBuilder from '@/src/components/WidgetSettingsBuilder/WidgetSettingsBuilder';
import { getCodeFromWidgetTemplateFile } from '@/src/requests/getCodeFromWidgetTemplateFile';
import { createWidgetTemplateDraft } from '@/src/store/actions/createWidgetTemplateDraft';
import { getGroupsAction } from '@/src/store/actions/getGroupsAction';
import { getWidgetTemplateFiles } from '@/src/store/actions/getWidgetTemplateFiles';
import { widgetTemplateDraftReset } from '@/src/store/counter/widgetTemplateDraftSlice';
import {
  addWidgetTemplateFiles,
  removeWidgetTemplateFiles,
  setWidgetTemplateFiles
} from '@/src/store/counter/widgetTemplateFilesSlice';
import { State } from '@/src/store/initialState';
import { store } from '@/src/store/store';
import { TabMUIButton } from '@/src/styles/muiButtonStyles';
import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
import { EAssetResourceType } from '@/types/apiTypes';
import { Grid, MenuItem, Select } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState, useMemo } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { getWidgetTemplateDraftMappingsAction } from '@/src/store/actions/getWidgetTemplateDraftMappingsAction';
import { getWidgetTemplateConfigurationsAction } from '@/src/store/actions/WidgetTemplateConfigurations/getWidgetTemplateConfigurationsAction';

const generatePreviewUrl = (html: string, css: string, js: string) => {
  if (!html) return '';
  let finalHtml = html;

  // Remove existing CSS/JS links to avoid conflicts
  finalHtml = finalHtml.replace(/<link[^>]+href="[^"]+\.css"[^>]*>/gi, '');
  finalHtml = finalHtml.replace(
    /<script[^>]+src="[^"]+\.js"[^>]*><\/script>/gi,
    ''
  );

  // Inject CSS
  if (css && css.trim().length > 0) {
    const styleTag = `<style>\n${css}\n</style>`;
    if (finalHtml.includes('</head>')) {
      finalHtml = finalHtml.replace('</head>', `${styleTag}\n</head>`);
    } else {
      finalHtml = `${styleTag}\n${finalHtml}`;
    }
  }

  // Inject JS
  if (js && js.trim().length > 0) {
    const scriptTag = `<script>\n${js}\n</script>`;
    if (finalHtml.includes('</body>')) {
      finalHtml = finalHtml.replace('</body>', `${scriptTag}\n</body>`);
    } else {
      finalHtml = `${finalHtml}\n${scriptTag}`;
    }
  }

  // Inject Navigation Interceptor Script
  // This script prevents default link behavior and sends a message to the parent React component
  const navigationScript = `
    <script>
      document.addEventListener('click', function(e) {
        const link = e.target.closest('a');
        if (link) {
          // Check for data-filename first, then data-page-link/id
          const target = link.getAttribute('data-href')
          
          if (target) {
            e.preventDefault();
            window.parent.postMessage({ type: 'NAVIGATE_TO_FILE', target: target }, '*');
          }
        }
      });
    </script>
  `;

  if (finalHtml.includes('</body>')) {
    finalHtml = finalHtml.replace('</body>', `${navigationScript}\n</body>`);
  } else {
    finalHtml += navigationScript;
  }

  // Ensure HTML structure
  if (!finalHtml.includes('<html') && !finalHtml.includes('<!DOCTYPE')) {
    finalHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"></head><body>${finalHtml}</body></html>`;
  }

  const blob = new Blob([finalHtml], { type: 'text/html' });
  return URL.createObjectURL(blob);
};

export default function EditWidget() {
  const dispatch = useDispatch();

  const [jsContent, setJsContent] = useState<string>('');
  const [cssContent, setCssContent] = useState<string>('');
  const [htmlContent, setHtmlContent] = useState<string>('');

  const [activeCode, setActiveCode] = useState<string>('');
  const [previewFileId, setPreviewFileId] = useState<string>('');

  const [displaysOption, setDisplaysOption] = useState<boolean>(false);
  const [editorMode, setEditorMode] = useState<string>('Visualization');
  const [editorType, setEditorType] = useState<string>('');
  const [modeMapping, setModeMapping] = useState<boolean>(false);

  const [name, setName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [cssClass, setCssClass] = useState<string>('');
  const [data, setData] = useState<string>('');
  const [svg, setSvg] = useState<string>('');

  const [widgetTemplateId, setWidgetTemplateId] = useState<string>('');
  const [departmentId, setDepartmentId] = useState<string>('');
  const [openInfoModal, setOpenInfoModal] = useState<boolean>(false);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  const searchParams = useSearchParams();
  const methods = useForm({ defaultValues: { items: [] } });
  const componentList = useSelector((state: State) => state.componentList);

  useEffect(() => {
    const widgetId = searchParams.get('widgetTemplateId');
    const depId = searchParams.get('departmentId');
    if (widgetId) setWidgetTemplateId(widgetId);
    if (depId) setDepartmentId(depId);
  }, [searchParams]);

  useEffect(() => {
    if (departmentId && widgetTemplateId) {
      store.dispatch(createWidgetTemplateDraft(departmentId, widgetTemplateId));
    }
  }, [departmentId, widgetTemplateId]);

  useEffect(() => {
    if (departmentId) {
      store.dispatch(getGroupsAction(departmentId, 'WIDGET_TEMPLATE'));
    }
  }, [departmentId]);

  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft
  );

  useEffect(() => {
    if (widgetTemplateDraft.draftId) {
      store.dispatch(
        getWidgetTemplateDraftMappingsAction(widgetTemplateDraft.draftId)
      );
    }
  }, [widgetTemplateDraft, componentList]);

  useEffect(() => {
    if (widgetTemplateDraft.name) {
      setName(widgetTemplateDraft.name);
      setDescription(widgetTemplateDraft.description);
    }
  }, [widgetTemplateDraft]);

  useEffect(() => {
    if (widgetTemplateDraft.draftId) {
      store.dispatch(
        getWidgetTemplateFiles(
          widgetTemplateDraft.draftId,
          widgetTemplateDraft.sourceId
        )
      );
    }
  }, [widgetTemplateDraft]);

  const widgetTemplateFiles = useSelector(
    (state: State) => state.widgetTemplateFiles
  );

  // 1. Дефолтный файл для превью
  useEffect(() => {
    if (!widgetTemplateFiles || widgetTemplateFiles.length === 0) return;
    if (previewFileId) return;
    const priorityFile = widgetTemplateFiles.find(
      (f) => f.name === 'index.html' || f.name === 'home-page.html'
    );
    if (priorityFile) {
      setPreviewFileId(priorityFile.id);
    } else {
      const firstHtml = widgetTemplateFiles.find(
        (f) => f.contentType === 'text/html'
      );
      if (firstHtml) setPreviewFileId(firstHtml.id);
    }
  }, [widgetTemplateFiles, previewFileId]);

  // 2. Загрузка контента для превью
  useEffect(() => {
    if (!previewFileId || !widgetTemplateFiles) return;
    const loadPreviewData = async () => {
      const htmlFile = widgetTemplateFiles.find((f) => f.id === previewFileId);
      if (!htmlFile) return;
      setHtmlContent('');
      setCssContent('');
      setJsContent('');
      await getCodeFromWidgetTemplateFile(htmlFile.id, setHtmlContent);
      const baseName =
        htmlFile.name.substring(0, htmlFile.name.lastIndexOf('.')) ||
        htmlFile.name;
      const cssFile = widgetTemplateFiles.find(
        (f) => f.name === `${baseName}.css` && f.contentType === 'text/css'
      );
      if (cssFile)
        await getCodeFromWidgetTemplateFile(cssFile.id, setCssContent);
      const jsFile = widgetTemplateFiles.find(
        (f) =>
          f.name === `${baseName}.js` && f.contentType === 'text/javascript'
      );
      if (jsFile) await getCodeFromWidgetTemplateFile(jsFile.id, setJsContent);
    };
    loadPreviewData();
  }, [previewFileId, widgetTemplateFiles]);

  // 3. Blob URL Generation
  useEffect(() => {
    const url = generatePreviewUrl(htmlContent, cssContent, jsContent);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [htmlContent, cssContent, jsContent]);

  // 4. Handle Navigation Messages from Iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'NAVIGATE_TO_FILE' && widgetTemplateFiles) {
        const target = event.data.target;

        // Try to find by ID, Name, or check if 'home-page' is implied
        let foundFile = widgetTemplateFiles.find(
          (f) => f.id === target || f.name === target
        );

        // Extra logic: if just "about-page" is passed, try "about-page.html"
        if (
          !foundFile &&
          typeof target === 'string' &&
          !target.endsWith('.html')
        ) {
          foundFile = widgetTemplateFiles.find(
            (f) => f.name === `${target}.html`
          );
        }

        if (foundFile && foundFile.contentType === 'text/html') {
          setPreviewFileId(foundFile.id);
        } else {
          console.warn('Navigation failed: File not found for target:', target);
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [widgetTemplateFiles]);

  // Загрузка кода в редактор
  useEffect(() => {
    if (editorMode === 'Visualization' || !widgetTemplateFiles) return;
    const activeFile = widgetTemplateFiles.find((f) => f.id === editorMode);
    if (activeFile) {
      getCodeFromWidgetTemplateFile(activeFile.id, setActiveCode);
    }
  }, [editorMode, widgetTemplateFiles]);

  useEffect(() => {
    return () => {
      dispatch(widgetTemplateDraftReset());
    };
  }, []);

  useEffect(() => {
    store.dispatch(
      getWidgetTemplateConfigurationsAction(widgetTemplateId, 'UI')
    );
  }, [widgetTemplateId, widgetTemplateDraft]);

  const widgetTemplateConfigurations = useSelector(
    (state: State) => state.widgetTemplateConfigurations
  );
  const widgetTemplateDraftMappings = useSelector(
    (state: State) => state.widgetTemplateDraftMappings
  );

  const filesToSave = useMemo(() => {
    if (editorMode === 'Visualization' || !widgetTemplateFiles) {
      return widgetTemplateFiles;
    }
    const currentFile = widgetTemplateFiles.find((f) => f.id === editorMode);
    return currentFile ? [currentFile] : [];
  }, [widgetTemplateFiles, editorMode]);

  return (
    <FormProvider {...methods}>
      <Box sx={{ width: '100%', height: '100%', overflowY: 'scroll' }}>
        <WidgetEditorSubHeader
          openMappingEditor={() => setModeMapping(true)}
          pageName={`Edit widget: "${widgetTemplateDraft.name}"`}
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
          html={editorType === 'text/html' ? activeCode : ''}
          js={editorType === 'text/javascript' ? activeCode : ''}
          cssContent={editorType === 'text/css' ? activeCode : ''}
          widgetTemplateId={widgetTemplateId}
          widgetTemplateFiles={filesToSave}
          widgetTemplateDraft={widgetTemplateDraft}
          departmentId={departmentId}
          openInfoModal={openInfoModal}
          setOpenInfoModal={setOpenInfoModal}
          isNew={false}
        />

        {((widgetTemplateConfigurations?.sections?.length ?? 0) > 0 ||
          (widgetTemplateDraftMappings?.mappings?.length ?? 0) > 0) && (
          <WidgetSettingsBuilder
            widgetTemplateDraftId={widgetTemplateDraft.draftId}
            widgetTemplateId={widgetTemplateId}
            departmentId={departmentId}
          />
        )}

        {modeMapping ? (
          <MappingEditor close={() => setModeMapping(false)} />
        ) : null}

        {displaysOption ? (
          <Box sx={{ p: 4 }}>Old Tiled Mode</Box>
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
              <Box sx={{ position: 'relative' }}>
                <SideBarRedactor
                  setCurrentId={setEditorMode}
                  currentId={editorMode}
                  handleFileInputChange={() => void 0}
                  assetList={(widgetTemplateFiles as INode[]) || []}
                  instanceInfo={{
                    draftId: widgetTemplateDraft.draftId,
                    sourceId: widgetTemplateDraft.sourceId,
                    type: EAssetResourceType.WIDGET_TEMPLATE
                  }}
                  addItemToList={(item) =>
                    store.dispatch(addWidgetTemplateFiles(item))
                  }
                  removeItemsFromList={(itemsIds) =>
                    store.dispatch(removeWidgetTemplateFiles(itemsIds))
                  }
                  setAssetList={(newList) =>
                    store.dispatch(setWidgetTemplateFiles(newList))
                  }
                />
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
                    sx={{ padding: '0 12px', alignItems: 'center' }}
                  >
                    <TypographyMontserrat500 fontSize={'16px'}>
                      Widget code
                    </TypographyMontserrat500>
                  </Stack>

                  {/* TABS WITH SCROLL */}
                  <Stack
                    flexDirection={'row'}
                    sx={{
                      height: '40px',
                      padding: '4px 4px 4px 4px',
                      gap: '4px',
                      width: '100%',
                      overflowX: 'auto',
                      whiteSpace: 'nowrap',
                      '&::-webkit-scrollbar': { height: '4px' },
                      '&::-webkit-scrollbar-track': {
                        background: 'transparent'
                      },
                      '&::-webkit-scrollbar-thumb': {
                        background: '#444',
                        borderRadius: '4px'
                      },
                      '&::-webkit-scrollbar-thumb:hover': { background: '#666' }
                    }}
                  >
                    {widgetTemplateFiles?.map((file) => (
                      <Box
                        key={file.id}
                        sx={{ flexShrink: 0 }}
                      >
                        <TabMUIButton
                          selected={editorMode === file.id}
                          onClick={() => {
                            setEditorMode(file.id);
                            setEditorType(file.contentType);
                          }}
                        >
                          {file.contentType === 'text/html' ? (
                            <HtmlIcon />
                          ) : null}
                          {file.contentType === 'text/javascript' ? (
                            <JavascriptIcon />
                          ) : null}
                          {file.contentType === 'text/css' ? <CssIcon /> : null}
                          <TypographyMontserrat500
                            sx={{ fontSize: '14px', whiteSpace: 'nowrap' }}
                          >
                            {file.name}
                          </TypographyMontserrat500>
                        </TabMUIButton>
                      </Box>
                    ))}
                    <Box
                      sx={{
                        flexShrink: 0,
                        position: 'sticky',
                        right: 0,
                        zIndex: 2,
                        backgroundColor: '#10161C',
                        borderLeft: '1px solid #FFFFFF26'
                      }}
                    >
                      <TabMUIButton
                        selected={editorMode === 'Visualization'}
                        onClick={() => {
                          setEditorMode('Visualization');
                          setEditorType('Visualization');
                        }}
                      >
                        <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                          Visualization
                        </TypographyMontserrat500>
                      </TabMUIButton>
                    </Box>
                  </Stack>

                  <Stack
                    sx={{
                      borderTop: '1px solid #FFFFFF26',
                      width: 'calc(100%)',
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
                      {editorMode === 'Visualization' ? (
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            height: '100%'
                          }}
                        >
                          <Box
                            sx={{
                              padding: '10px 15px',
                              backgroundColor: '#182029',
                              borderBottom: '1px solid #333',
                              display: 'flex',
                              alignItems: 'center',
                              gap: 2
                            }}
                          >
                            <TypographyMontserrat500
                              sx={{ color: '#aaa', fontSize: '14px' }}
                            >
                              Preview Page:
                            </TypographyMontserrat500>
                            <Select
                              value={previewFileId || ''}
                              onChange={(e) => setPreviewFileId(e.target.value)}
                              size='small'
                              sx={{
                                backgroundColor: '#232a34',
                                color: '#fff',
                                minWidth: '220px',
                                height: '32px',
                                '.MuiSelect-icon': { color: '#888' },
                                '.MuiOutlinedInput-notchedOutline': {
                                  borderColor: '#444'
                                }
                              }}
                            >
                              {widgetTemplateFiles
                                ?.filter((f) => f.contentType === 'text/html')
                                .map((file) => (
                                  <MenuItem
                                    key={file.id}
                                    value={file.id}
                                  >
                                    {file.name}
                                  </MenuItem>
                                ))}
                            </Select>
                          </Box>
                          <Box
                            sx={{
                              width: '100%',
                              height: '100%',
                              backgroundColor: '#10161C',
                              borderRadius: '6px'
                            }}
                          >
                            <iframe
                              height={'100%'}
                              width={'100%'}
                              src={
                                previewUrl || widgetTemplateDraft.htmlRootUrl
                              }
                              style={{ border: 'none' }}
                            />
                          </Box>
                        </Box>
                      ) : (
                        <CodeMirrorComponent
                          visualistation={
                            previewUrl || widgetTemplateDraft.htmlRootUrl
                          }
                          language={editorMode}
                          editorType={editorType}
                          tiled={false}
                          codeInFile={activeCode}
                          setJsContent={(val) => {
                            if (editorType === 'text/javascript')
                              setActiveCode(val);
                          }}
                          setCssContent={(val) => {
                            if (editorType === 'text/css') setActiveCode(val);
                          }}
                          setHtmlContent={(val) => {
                            if (editorType === 'text/html') setActiveCode(val);
                          }}
                          widgetTemplateDraft={widgetTemplateDraft}
                          widgetTemplateFiles={widgetTemplateFiles}
                        />
                      )}
                    </Box>
                  </Stack>
                </Grid>
              </Box>
            </Grid>
          </Box>
        )}
      </Box>
    </FormProvider>
  );
}

// 'use client';

// import MappingEditor from '@/app/edit_widget/components/MappingEditor';
// import CssIcon from '@/public/icons/widgetEditor/Css.icon';
// import HtmlIcon from '@/public/icons/widgetEditor/Html.icon';
// import JavascriptIcon from '@/public/icons/widgetEditor/Javascript.icon';
// import { INode } from '@/src/components';
// import WidgetEditorSubHeader from '@/src/components/AllSubHeaders/WidgetEditorSubHeader/WidgetEditorSubHeader';
// import TabSign from '@/src/components/CodeEditorLayout/TabSign';
// import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';
// import CodeMirrorComponentTiled from '@/src/components/CodeMirror/CodeMirrorComponentTiled';
// import { SideBarRedactor } from '@/src/components/SideBarRedactor/SideBarRedactor';
// import WidgetSettingsBuilder from '@/src/components/WidgetSettingsBuilder/WidgetSettingsBuilder';
// import { getCodeFromWidgetTemplateFile } from '@/src/requests/getCodeFromWidgetTemplateFile';
// import { createWidgetTemplateDraft } from '@/src/store/actions/createWidgetTemplateDraft';
// import { getGroupsAction } from '@/src/store/actions/getGroupsAction';
// import { getWidgetTemplateFiles } from '@/src/store/actions/getWidgetTemplateFiles';
// import { widgetTemplateDraftReset } from '@/src/store/counter/widgetTemplateDraftSlice';
// import {
//   addWidgetTemplateFiles,
//   removeWidgetTemplateFiles,
//   setWidgetTemplateFiles
// } from '@/src/store/counter/widgetTemplateFilesSlice';
// import { State } from '@/src/store/initialState';
// import { store } from '@/src/store/store';
// import { TabMUIButton } from '@/src/styles/muiButtonStyles';
// import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
// import { EAssetResourceType } from '@/types/apiTypes';
// import { Grid, MenuItem, Select } from '@mui/material';
// import { Box, Stack } from '@mui/system';
// import { useSearchParams } from 'next/navigation';
// import { useEffect, useState, useMemo } from 'react'; // Добавил useMemo
// import { FormProvider, useForm } from 'react-hook-form';
// import { useDispatch, useSelector } from 'react-redux';
// import { getWidgetTemplateDraftMappingsAction } from '@/src/store/actions/getWidgetTemplateDraftMappingsAction';
// import { getWidgetTemplateConfigurationsAction } from '@/src/store/actions/WidgetTemplateConfigurations/getWidgetTemplateConfigurationsAction';

// const generatePreviewUrl = (html: string, css: string, js: string) => {
//   if (!html) return '';
//   let finalHtml = html;
//   finalHtml = finalHtml.replace(/<link[^>]+href="[^"]+\.css"[^>]*>/gi, '');
//   finalHtml = finalHtml.replace(
//     /<script[^>]+src="[^"]+\.js"[^>]*><\/script>/gi,
//     ''
//   );
//   if (css && css.trim().length > 0) {
//     const styleTag = `<style>\n${css}\n</style>`;
//     if (finalHtml.includes('</head>')) {
//       finalHtml = finalHtml.replace('</head>', `${styleTag}\n</head>`);
//     } else {
//       finalHtml = `${styleTag}\n${finalHtml}`;
//     }
//   }
//   if (js && js.trim().length > 0) {
//     const scriptTag = `<script>\n${js}\n</script>`;
//     if (finalHtml.includes('</body>')) {
//       finalHtml = finalHtml.replace('</body>', `${scriptTag}\n</body>`);
//     } else {
//       finalHtml = `${finalHtml}\n${scriptTag}`;
//     }
//   }
//   if (!finalHtml.includes('<html') && !finalHtml.includes('<!DOCTYPE')) {
//     finalHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"></head><body>${finalHtml}</body></html>`;
//   }
//   const blob = new Blob([finalHtml], { type: 'text/html' });
//   return URL.createObjectURL(blob);
// };

// export default function EditWidget() {
//   const dispatch = useDispatch();

//   const [jsContent, setJsContent] = useState<string>('');
//   const [cssContent, setCssContent] = useState<string>('');
//   const [htmlContent, setHtmlContent] = useState<string>('');

//   const [activeCode, setActiveCode] = useState<string>('');
//   const [previewFileId, setPreviewFileId] = useState<string>('');

//   const [displaysOption, setDisplaysOption] = useState<boolean>(false);
//   const [editorMode, setEditorMode] = useState<string>('Visualization');
//   const [editorType, setEditorType] = useState<string>('');
//   const [html, setHtml] = useState(1);
//   const [css, setCss] = useState(1);
//   const [modeMapping, setModeMapping] = useState<boolean>(false);

//   const [name, setName] = useState<string>('');
//   const [description, setDescription] = useState<string>('');
//   const [cssClass, setCssClass] = useState<string>('');
//   const [data, setData] = useState<string>('');
//   const [svg, setSvg] = useState<string>('');

//   const [widgetTemplateId, setWidgetTemplateId] = useState<string>('');
//   const [departmentId, setDepartmentId] = useState<string>('');
//   const [openInfoModal, setOpenInfoModal] = useState<boolean>(false);
//   const [previewUrl, setPreviewUrl] = useState<string>('');

//   const searchParams = useSearchParams();
//   const methods = useForm({ defaultValues: { items: [] } });
//   const componentList = useSelector((state: State) => state.componentList);

//   useEffect(() => {
//     const widgetId = searchParams.get('widgetTemplateId');
//     const depId = searchParams.get('departmentId');
//     if (widgetId) setWidgetTemplateId(widgetId);
//     if (depId) setDepartmentId(depId);
//   }, [searchParams]);

//   useEffect(() => {
//     if (departmentId && widgetTemplateId) {
//       store.dispatch(createWidgetTemplateDraft(departmentId, widgetTemplateId));
//     }
//   }, [departmentId, widgetTemplateId]);

//   useEffect(() => {
//     if (departmentId) {
//       store.dispatch(getGroupsAction(departmentId, 'WIDGET_TEMPLATE'));
//     }
//   }, [departmentId]);

//   const widgetTemplateDraft = useSelector(
//     (state: State) => state.widgetTemplateDraft
//   );

//   useEffect(() => {
//     if (widgetTemplateDraft.draftId) {
//       store.dispatch(
//         getWidgetTemplateDraftMappingsAction(widgetTemplateDraft.draftId)
//       );
//     }
//   }, [widgetTemplateDraft, componentList]);

//   useEffect(() => {
//     if (widgetTemplateDraft.name) {
//       setName(widgetTemplateDraft.name);
//       setDescription(widgetTemplateDraft.description);
//     }
//   }, [widgetTemplateDraft]);

//   useEffect(() => {
//     if (widgetTemplateDraft.draftId) {
//       store.dispatch(
//         getWidgetTemplateFiles(
//           widgetTemplateDraft.draftId,
//           widgetTemplateDraft.sourceId
//         )
//       );
//     }
//   }, [widgetTemplateDraft]);

//   const widgetTemplateFiles = useSelector(
//     (state: State) => state.widgetTemplateFiles
//   );

//   // 1. Дефолтный файл для превью
//   useEffect(() => {
//     if (!widgetTemplateFiles || widgetTemplateFiles.length === 0) return;
//     if (previewFileId) return;
//     const priorityFile = widgetTemplateFiles.find(
//       (f) => f.name === 'index.html' || f.name === 'home-page.html'
//     );
//     if (priorityFile) {
//       setPreviewFileId(priorityFile.id);
//     } else {
//       const firstHtml = widgetTemplateFiles.find(
//         (f) => f.contentType === 'text/html'
//       );
//       if (firstHtml) setPreviewFileId(firstHtml.id);
//     }
//   }, [widgetTemplateFiles, previewFileId]);

//   // 2. Загрузка контента для превью
//   useEffect(() => {
//     if (!previewFileId || !widgetTemplateFiles) return;
//     const loadPreviewData = async () => {
//       const htmlFile = widgetTemplateFiles.find((f) => f.id === previewFileId);
//       if (!htmlFile) return;
//       setHtmlContent('');
//       setCssContent('');
//       setJsContent('');
//       await getCodeFromWidgetTemplateFile(htmlFile.id, setHtmlContent);
//       const baseName =
//         htmlFile.name.substring(0, htmlFile.name.lastIndexOf('.')) ||
//         htmlFile.name;
//       const cssFile = widgetTemplateFiles.find(
//         (f) => f.name === `${baseName}.css` && f.contentType === 'text/css'
//       );
//       if (cssFile)
//         await getCodeFromWidgetTemplateFile(cssFile.id, setCssContent);
//       const jsFile = widgetTemplateFiles.find(
//         (f) =>
//           f.name === `${baseName}.js` && f.contentType === 'text/javascript'
//       );
//       if (jsFile) await getCodeFromWidgetTemplateFile(jsFile.id, setJsContent);
//     };
//     loadPreviewData();
//   }, [previewFileId, widgetTemplateFiles]);

//   // 3. Blob URL
//   useEffect(() => {
//     const url = generatePreviewUrl(htmlContent, cssContent, jsContent);
//     setPreviewUrl(url);
//     return () => URL.revokeObjectURL(url);
//   }, [htmlContent, cssContent, jsContent]);

//   // Загрузка кода в редактор
//   useEffect(() => {
//     if (editorMode === 'Visualization' || !widgetTemplateFiles) return;
//     const activeFile = widgetTemplateFiles.find((f) => f.id === editorMode);
//     if (activeFile) {
//       getCodeFromWidgetTemplateFile(activeFile.id, setActiveCode);
//     }
//   }, [editorMode, widgetTemplateFiles]);

//   useEffect(() => {
//     return () => {
//       dispatch(widgetTemplateDraftReset());
//     };
//   }, []);

//   useEffect(() => {
//     store.dispatch(
//       getWidgetTemplateConfigurationsAction(widgetTemplateId, 'UI')
//     );
//   }, [widgetTemplateId, widgetTemplateDraft]);

//   const widgetTemplateConfigurations = useSelector(
//     (state: State) => state.widgetTemplateConfigurations
//   );
//   const widgetTemplateDraftMappings = useSelector(
//     (state: State) => state.widgetTemplateDraftMappings
//   );

//   // --- КРИТИЧЕСКОЕ ИСПРАВЛЕНИЕ ДЛЯ СОХРАНЕНИЯ ---

//   // Создаем отфильтрованный список файлов для передачи в хедер (который отвечает за сохранение).
//   // Если мы редактируем файл, мы передаем массив, содержащий ТОЛЬКО этот файл.
//   // Таким образом, функция сохранения, которая перебирает массив, обновит только его.
//   const filesToSave = useMemo(() => {
//     if (editorMode === 'Visualization' || !widgetTemplateFiles) {
//       // В режиме визуализации сохранение обычно не требуется, но оставляем всё как есть
//       return widgetTemplateFiles;
//     }

//     // Находим текущий редактируемый файл
//     const currentFile = widgetTemplateFiles.find((f) => f.id === editorMode);

//     // Возвращаем массив только с этим файлом.
//     // Хедер/useWidgetSave будет думать, что в проекте всего 1 файл, и сохранит только его контент (activeCode).
//     return currentFile ? [currentFile] : [];
//   }, [widgetTemplateFiles, editorMode]);

//   return (
//     <FormProvider {...methods}>
//       <Box sx={{ width: '100%', height: '100%', overflowY: 'scroll' }}>
//         <WidgetEditorSubHeader
//           openMappingEditor={() => setModeMapping(true)}
//           pageName={`Edit widget: "${widgetTemplateDraft.name}"`}
//           name={name}
//           setName={setName}
//           description={description}
//           setDescription={setDescription}
//           cssClass={cssClass}
//           setCssClass={setCssClass}
//           data={data}
//           setData={setData}
//           displaysOption={displaysOption}
//           setDisplaysOption={setDisplaysOption}
//           svg={svg}
//           setSvg={setSvg}
//           // ВАЖНО: Передаем activeCode в соответствующий проп, а остальные оставляем как placeholder
//           // Так как мы передаем только 1 файл в widgetTemplateFiles (filesToSave),
//           // логика сохранения возьмет нужный проп для этого типа файла.
//           html={editorType === 'text/html' ? activeCode : ''}
//           js={editorType === 'text/javascript' ? activeCode : ''}
//           cssContent={editorType === 'text/css' ? activeCode : ''}
//           widgetTemplateId={widgetTemplateId}
//           // ВАЖНО: Передаем отфильтрованный список!
//           widgetTemplateFiles={filesToSave}
//           widgetTemplateDraft={widgetTemplateDraft}
//           departmentId={departmentId}
//           openInfoModal={openInfoModal}
//           setOpenInfoModal={setOpenInfoModal}
//           isNew={false}
//         />

//         {((widgetTemplateConfigurations?.sections?.length ?? 0) > 0 ||
//           (widgetTemplateDraftMappings?.mappings?.length ?? 0) > 0) && (
//           <WidgetSettingsBuilder
//             widgetTemplateDraftId={widgetTemplateDraft.draftId}
//             widgetTemplateId={widgetTemplateId}
//             departmentId={departmentId}
//           />
//         )}

//         {modeMapping ? (
//           <MappingEditor close={() => setModeMapping(false)} />
//         ) : null}

//         {displaysOption ? (
//           <Box sx={{ p: 4 }}>Old Tiled Mode</Box>
//         ) : (
//           <Box
//             sx={{
//               display: 'flex',
//               justifyContent: 'left',
//               margin: '0 40px 40px 40px',
//               backgroundColor: '#10161C80',
//               borderRadius: '6px',
//               width: 'calc(100% - 80px)',
//               height: '100%',
//               overflow: 'hidden'
//             }}
//           >
//             <Grid
//               sx={{
//                 display: 'inline-grid',
//                 width: '100%',
//                 gridTemplateColumns: '1fr 5fr'
//               }}
//             >
//               <Box sx={{ position: 'relative' }}>
//                 <SideBarRedactor
//                   setCurrentId={setEditorMode}
//                   currentId={editorMode}
//                   handleFileInputChange={() => void 0}
//                   // Sidebar должен видеть ВСЕ файлы, чтобы переключаться между ними
//                   assetList={(widgetTemplateFiles as INode[]) || []}
//                   instanceInfo={{
//                     draftId: widgetTemplateDraft.draftId,
//                     sourceId: widgetTemplateDraft.sourceId,
//                     type: EAssetResourceType.WIDGET_TEMPLATE
//                   }}
//                   addItemToList={(item) =>
//                     store.dispatch(addWidgetTemplateFiles(item))
//                   }
//                   removeItemsFromList={(itemsIds) =>
//                     store.dispatch(removeWidgetTemplateFiles(itemsIds))
//                   }
//                   setAssetList={(newList) =>
//                     store.dispatch(setWidgetTemplateFiles(newList))
//                   }
//                 />
//               </Box>
//               <Box sx={{ height: '100%' }}>
//                 <Grid
//                   sx={{
//                     height: '100%',
//                     gridTemplateRows: '52px 38px 1fr',
//                     display: 'grid'
//                   }}
//                 >
//                   <Stack
//                     flexDirection={'row'}
//                     sx={{ padding: '0 12px', alignItems: 'center' }}
//                   >
//                     <TypographyMontserrat500 fontSize={'16px'}>
//                       Widget code
//                     </TypographyMontserrat500>
//                   </Stack>

//                   {/* TABS WITH SCROLL */}
//                   <Stack
//                     flexDirection={'row'}
//                     sx={{
//                       height: '40px',
//                       padding: '4px 4px 4px 4px',
//                       gap: '4px',
//                       width: '100%',
//                       overflowX: 'auto',
//                       whiteSpace: 'nowrap',
//                       '&::-webkit-scrollbar': { height: '4px' },
//                       '&::-webkit-scrollbar-track': {
//                         background: 'transparent'
//                       },
//                       '&::-webkit-scrollbar-thumb': {
//                         background: '#444',
//                         borderRadius: '4px'
//                       },
//                       '&::-webkit-scrollbar-thumb:hover': { background: '#666' }
//                     }}
//                   >
//                     {widgetTemplateFiles?.map((file) => (
//                       <Box
//                         key={file.id}
//                         sx={{ flexShrink: 0 }}
//                       >
//                         <TabMUIButton
//                           selected={editorMode === file.id}
//                           onClick={() => {
//                             setEditorMode(file.id);
//                             setEditorType(file.contentType);
//                           }}
//                         >
//                           {file.contentType === 'text/html' ? (
//                             <HtmlIcon />
//                           ) : null}
//                           {file.contentType === 'text/javascript' ? (
//                             <JavascriptIcon />
//                           ) : null}
//                           {file.contentType === 'text/css' ? <CssIcon /> : null}
//                           <TypographyMontserrat500
//                             sx={{ fontSize: '14px', whiteSpace: 'nowrap' }}
//                           >
//                             {file.name}
//                           </TypographyMontserrat500>
//                         </TabMUIButton>
//                       </Box>
//                     ))}
//                     <Box
//                       sx={{
//                         flexShrink: 0,
//                         position: 'sticky',
//                         right: 0,
//                         zIndex: 2,
//                         backgroundColor: '#10161C',
//                         borderLeft: '1px solid #FFFFFF26'
//                       }}
//                     >
//                       <TabMUIButton
//                         selected={editorMode === 'Visualization'}
//                         onClick={() => {
//                           setEditorMode('Visualization');
//                           setEditorType('Visualization');
//                         }}
//                       >
//                         <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
//                           Visualization
//                         </TypographyMontserrat500>
//                       </TabMUIButton>
//                     </Box>
//                   </Stack>

//                   <Stack
//                     sx={{
//                       borderTop: '1px solid #FFFFFF26',
//                       width: 'calc(100%)',
//                       padding: '20px'
//                     }}
//                   >
//                     <Box
//                       sx={{
//                         width: '100%',
//                         height: '100%',
//                         backgroundColor: '#10161C',
//                         borderRadius: '6px'
//                       }}
//                     >
//                       {editorMode === 'Visualization' ? (
//                         <Box
//                           sx={{
//                             display: 'flex',
//                             flexDirection: 'column',
//                             height: '100%'
//                           }}
//                         >
//                           <Box
//                             sx={{
//                               padding: '10px 15px',
//                               backgroundColor: '#182029',
//                               borderBottom: '1px solid #333',
//                               display: 'flex',
//                               alignItems: 'center',
//                               gap: 2
//                             }}
//                           >
//                             <TypographyMontserrat500
//                               sx={{ color: '#aaa', fontSize: '14px' }}
//                             >
//                               Preview Page:
//                             </TypographyMontserrat500>
//                             <Select
//                               value={previewFileId || ''}
//                               onChange={(e) => setPreviewFileId(e.target.value)}
//                               size='small'
//                               sx={{
//                                 backgroundColor: '#232a34',
//                                 color: '#fff',
//                                 minWidth: '220px',
//                                 height: '32px',
//                                 '.MuiSelect-icon': { color: '#888' },
//                                 '.MuiOutlinedInput-notchedOutline': {
//                                   borderColor: '#444'
//                                 }
//                               }}
//                             >
//                               {widgetTemplateFiles
//                                 ?.filter((f) => f.contentType === 'text/html')
//                                 .map((file) => (
//                                   <MenuItem
//                                     key={file.id}
//                                     value={file.id}
//                                   >
//                                     {file.name}
//                                   </MenuItem>
//                                 ))}
//                             </Select>
//                           </Box>
//                           <Box
//                             sx={{
//                               width: '100%',
//                               height: '100%',
//                               backgroundColor: '#10161C',
//                               borderRadius: '6px'
//                             }}
//                           >
//                             <iframe
//                               height={'100%'}
//                               width={'100%'}
//                               src={
//                                 previewUrl || widgetTemplateDraft.htmlRootUrl
//                               }
//                               style={{ border: 'none' }}
//                             />
//                           </Box>
//                         </Box>
//                       ) : (
//                         <CodeMirrorComponent
//                           visualistation={
//                             previewUrl || widgetTemplateDraft.htmlRootUrl
//                           }
//                           language={editorMode}
//                           editorType={editorType}
//                           tiled={false}
//                           // Используем activeCode для отображения и редактирования
//                           codeInFile={activeCode}
//                           // Обновляем activeCode при вводе
//                           setJsContent={(val) => {
//                             if (editorType === 'text/javascript')
//                               setActiveCode(val);
//                           }}
//                           setCssContent={(val) => {
//                             if (editorType === 'text/css') setActiveCode(val);
//                           }}
//                           setHtmlContent={(val) => {
//                             if (editorType === 'text/html') setActiveCode(val);
//                           }}
//                           widgetTemplateDraft={widgetTemplateDraft}
//                           widgetTemplateFiles={widgetTemplateFiles}
//                         />
//                       )}
//                     </Box>
//                   </Stack>
//                 </Grid>
//               </Box>
//             </Grid>
//           </Box>
//         )}
//       </Box>
//     </FormProvider>
//   );
// }
