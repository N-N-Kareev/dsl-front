'use client';

import MappingEditor from '@/app/edit_widget/components/MappingEditor';
import CssIcon from '@/public/icons/widgetEditor/Css.icon';
import HtmlIcon from '@/public/icons/widgetEditor/Html.icon';
import JavascriptIcon from '@/public/icons/widgetEditor/Javascript.icon';
import { INode } from '@/src/components';
import WidgetEditorSubHeader from '@/src/components/AllSubHeaders/WidgetEditorSubHeader/WidgetEditorSubHeader';
import TabSign from '@/src/components/CodeEditorLayout/TabSign';
import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';
import CodeMirrorComponentTiled from '@/src/components/CodeMirror/CodeMirrorComponentTiled';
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
import { Grid } from '@mui/material';
import { Box, Stack } from '@mui/system';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { getWidgetTemplateDraftMappingsAction } from '@/src/store/actions/getWidgetTemplateDraftMappingsAction';
import { getWidgetTemplateConfigurationsAction } from '@/src/store/actions/WidgetTemplateConfigurations/getWidgetTemplateConfigurationsAction';

// В начале компонента или в хуке
const generatePreviewUrl = (html: string, css: string, js: string) => {
  const source = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body { margin: 0; padding: 20px; font-family: sans-serif; }
        ${css}
      </style>
    </head>
    <body>
      ${html}
      <script>
        try {
           // Ждем полной загрузки DOM
           if (document.readyState === 'loading') {
             document.addEventListener('DOMContentLoaded', function() {
               ${js}
             });
           } else {
             // Если уже загружено - запускаем сразу
             (function() { ${js} })();
           }
        } catch (e) { console.error(e); }
      </script>
    </body>
    </html>
  `;
  const blob = new Blob([source], { type: 'text/html' });
  return URL.createObjectURL(blob);
};

export default function EditWidget() {
  const dispatch = useDispatch();
  const [jsContent, setJsContent] = useState<string>('');
  const [cssContent, setCssContent] = useState<string>('');
  const [htmlContent, setHtmlContent] = useState<string>('');

  const [displaysOption, setDisplaysOption] = useState<boolean>(false);
  const [editorMode, setEditorMode] = useState<string>('Visualization');
  const [editorType, setEditorType] = useState<string>('');
  const [html, setHtml] = useState(1);
  const [css, setCss] = useState(1);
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

  const methods = useForm({
    defaultValues: {
      items: []
    }
  });

  const componentList = useSelector((state: State) => state.componentList);

  useEffect(() => {
    const widgetId = searchParams.get('widgetTemplateId');
    const depId = searchParams.get('departmentId');
    if (widgetId) {
      setWidgetTemplateId(widgetId);
    }
    if (depId) {
      setDepartmentId(depId);
    }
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

  useEffect(() => {
    const url = generatePreviewUrl(htmlContent, cssContent, jsContent);
    setPreviewUrl(url);

    // Очистка памяти
    return () => URL.revokeObjectURL(url);
  }, [htmlContent, cssContent, jsContent]);

  const widgetTemplateFiles = useSelector(
    (state: State) => state.widgetTemplateFiles
  );

  useEffect(() => {
    if (widgetTemplateFiles) {
      widgetTemplateFiles.map(async (file) => {
        if (file.contentType === 'text/html') {
          await getCodeFromWidgetTemplateFile(file.id, setHtmlContent);
        }
        if (file.contentType === 'text/css') {
          await getCodeFromWidgetTemplateFile(file.id, setCssContent);
        }
        if (file.contentType === 'text/javascript') {
          await getCodeFromWidgetTemplateFile(file.id, setJsContent);
        }
      });
    }
  }, [widgetTemplateFiles]);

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

  return (
    <FormProvider {...methods}>
      <Box
        sx={{
          width: '100%',
          height: '100%',
          overflowY: 'scroll'
        }}
      >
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
          html={htmlContent}
          js={jsContent}
          cssContent={cssContent}
          widgetTemplateId={widgetTemplateId}
          widgetTemplateFiles={widgetTemplateFiles}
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
                    {widgetTemplateFiles
                      .filter((file) => file.contentType === 'text/html')
                      .map((file) => (
                        <TabMUIButton
                          key={file.id}
                          selected={html === 1}
                          onClick={() => setHtml(1)}
                        >
                          <HtmlIcon />
                          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                            {file.name}
                          </TypographyMontserrat500>
                        </TabMUIButton>
                      ))}
                  </Stack>
                  <CodeMirrorComponentTiled
                    language={'HTML'}
                    visualistation={widgetTemplateDraft.htmlRootUrl}
                    setJsContent={setJsContent}
                    setCssContent={setCssContent}
                    setHtmlContent={setHtmlContent}
                    editorType='text/html'
                    codeInFile={htmlContent}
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
                    {widgetTemplateFiles
                      .filter((file) => file.contentType === 'text/css')
                      .map((file) => (
                        <TabMUIButton
                          key={file.id}
                          selected={html === 1}
                          onClick={() => setCss(1)}
                        >
                          <CssIcon />
                          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                            {file.name}
                          </TypographyMontserrat500>
                        </TabMUIButton>
                      ))}
                  </Stack>

                  <CodeMirrorComponentTiled
                    language={'CSS'}
                    setJsContent={setJsContent}
                    setCssContent={setCssContent}
                    setHtmlContent={setHtmlContent}
                    visualistation={widgetTemplateDraft.htmlRootUrl}
                    codeInFile={cssContent}
                    editorType='text/css'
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
                    {widgetTemplateFiles
                      .filter((file) => file.contentType === 'text/javascript')
                      .map((file) => (
                        <TabMUIButton
                          key={file.id}
                          selected={html === 1}
                          onClick={() => setCss(1)}
                        >
                          <JavascriptIcon />
                          <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                            {file.name}
                          </TypographyMontserrat500>
                        </TabMUIButton>
                      ))}
                  </Stack>

                  <CodeMirrorComponentTiled
                    language={'JavaScript'}
                    setJsContent={setJsContent}
                    setCssContent={setCssContent}
                    setHtmlContent={setHtmlContent}
                    visualistation={widgetTemplateDraft.htmlRootUrl}
                    codeInFile={jsContent}
                    editorType='text/javascript'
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
                    <iframe
                      height={'100%'}
                      width={'100%'}
                      src={widgetTemplateDraft.htmlRootUrl}
                      onLoad={() => console.log('wait')}
                      style={{ border: 'none' }}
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
                    sx={{
                      padding: '0 12px',
                      alignItems: 'center'
                    }}
                  >
                    <TypographyMontserrat500 fontSize={'16px'}>
                      Widget code
                    </TypographyMontserrat500>
                  </Stack>
                  <Stack
                    flexDirection={'row'}
                    sx={{
                      height: '34px',
                      padding: '4px 4px 0px 4px',
                      gap: '4px'
                    }}
                  >
                    {widgetTemplateFiles?.map((file) => (
                      <TabMUIButton
                        key={file.id}
                        selected={editorMode === file.id}
                        onClick={async () => {
                          setEditorMode(file.id);
                          setEditorType(file.contentType);
                        }}
                      >
                        {file.contentType === 'text/html' ? <HtmlIcon /> : null}
                        {file.contentType === 'text/javascript' ? (
                          <JavascriptIcon />
                        ) : null}
                        {file.contentType === 'text/css' ? <CssIcon /> : null}
                        <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
                          {file.name}
                        </TypographyMontserrat500>
                      </TabMUIButton>
                    ))}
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
                  </Stack>
                  <Stack
                    sx={{
                      borderTop: '1px solid #FFFFFF26',
                      // width: 'calc(100% - 40px)',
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
                      <CodeMirrorComponent
                        visualistation={
                          previewUrl || widgetTemplateDraft.htmlRootUrl
                        }
                        language={editorMode}
                        editorType={editorType}
                        tiled={false}
                        codeInFile={
                          editorType === 'text/html'
                            ? htmlContent
                            : editorType === 'text/css'
                              ? cssContent
                              : jsContent
                        }
                        setJsContent={setJsContent}
                        setCssContent={setCssContent}
                        setHtmlContent={setHtmlContent}
                        widgetTemplateDraft={widgetTemplateDraft}
                        widgetTemplateFiles={widgetTemplateFiles}
                      />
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
