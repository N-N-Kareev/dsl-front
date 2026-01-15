'use client';

import MappingEditor from '@/app/edit_widget/components/MappingEditor';
import WidgetEditorSubHeader from '@/src/components/AllSubHeaders/WidgetEditorSubHeader/WidgetEditorSubHeader';
import WidgetSettingsBuilder from '@/src/components/WidgetSettingsBuilder/WidgetSettingsBuilder';
import { getCodeFromWidgetTemplateFile } from '@/src/requests/getCodeFromWidgetTemplateFile';
import { createWidgetTemplateDraft } from '@/src/store/actions/createWidgetTemplateDraft';
import { getGroupsAction } from '@/src/store/actions/getGroupsAction';
import { getWidgetTemplateFiles } from '@/src/store/actions/getWidgetTemplateFiles';
import { widgetTemplateDraftReset } from '@/src/store/counter/widgetTemplateDraftSlice';
import { State } from '@/src/store/initialState';
import { store } from '@/src/store/store';
import { Box } from '@mui/system';
import { useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { getWidgetTemplateDraftMappingsAction } from '@/src/store/actions/getWidgetTemplateDraftMappingsAction';
import { getWidgetTemplateConfigurationsAction } from '@/src/store/actions/WidgetTemplateConfigurations/getWidgetTemplateConfigurationsAction';
import { OneEditorWindow } from './components/OneEditorWindow';
import { MultipleEditorWindows } from './components/MultipleEditorWindows';

const generatePreviewUrl = (html: string, css: string, js: string) => {
  const source = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <style>
        body { margin: 0; padding: 20px; font-family: sans-serif; }
        ${css}
      </style>
    </head>
    <body>
      ${html}
      <script>
        try {
          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function () {
              ${js}
            });
          } else {
            (function () { ${js} })();
          }
        } catch (e) {
          console.error(e);
        }
      </script>
    </body>
    </html>
  `;
  const blob = new Blob([source], { type: 'text/html' });
  return URL.createObjectURL(blob);
};

export default function EditWidget() {
  const dispatch = useDispatch();
  const searchParams = useSearchParams();

  const [displaysOption, setDisplaysOption] = useState(false);
  const [editorMode, setEditorMode] = useState<string>('Visualization');
  const [editorType, setEditorType] = useState<string>('Visualization');
  const [modeMapping, setModeMapping] = useState(false);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const [widgetTemplateId, setWidgetTemplateId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [openInfoModal, setOpenInfoModal] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');

  const [htmlMap, setHtmlMap] = useState<Record<string, string>>({});
  const [cssMap, setCssMap] = useState<Record<string, string>>({});
  const [jsMap, setJsMap] = useState<Record<string, string>>({});

  const [activeHtmlId, setActiveHtmlId] = useState<string | null>(null);
  const [activeCssId, setActiveCssId] = useState<string | null>(null);
  const [activeJsId, setActiveJsId] = useState<string | null>(null);

  const methods = useForm({ defaultValues: { items: [] } });

  const widgetTemplateFiles = useSelector(
    (state: State) => state.widgetTemplateFiles
  );
  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft
  );
  const widgetTemplateConfigurations = useSelector(
    (state: State) => state.widgetTemplateConfigurations
  );
  const widgetTemplateDraftMappings = useSelector(
    (state: State) => state.widgetTemplateDraftMappings
  );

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

  useEffect(() => {
    if (widgetTemplateDraft.draftId) {
      store.dispatch(
        getWidgetTemplateDraftMappingsAction(widgetTemplateDraft.draftId)
      );
    }
  }, [widgetTemplateDraft.draftId]);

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
    if (!widgetTemplateFiles?.length) return;

    widgetTemplateFiles.forEach((file) => {
      const setter =
        file.contentType === 'text/html'
          ? setHtmlMap
          : file.contentType === 'text/css'
            ? setCssMap
            : file.contentType === 'text/javascript'
              ? setJsMap
              : null;

      if (setter) {
        getCodeFromWidgetTemplateFile(file.id, (code) => {
          setter((prev) => ({
            ...prev,
            [file.id]: code as string
          }));
        });
      }

      if (file.contentType === 'text/html' && !activeHtmlId)
        setActiveHtmlId(file.id);
      if (file.contentType === 'text/css' && !activeCssId)
        setActiveCssId(file.id);
      if (file.contentType === 'text/javascript' && !activeJsId)
        setActiveJsId(file.id);
    });

    if (editorMode === 'Visualization') {
      const first = widgetTemplateFiles[0];
      if (first) {
        setEditorMode(first.id);
        setEditorType(first.contentType);
      }
    }
  }, [widgetTemplateFiles]);

  const htmlCombined = useMemo(
    () => Object.values(htmlMap).join('\n'),
    [htmlMap]
  );
  const cssCombined = useMemo(() => Object.values(cssMap).join('\n'), [cssMap]);
  const jsCombined = useMemo(() => Object.values(jsMap).join('\n'), [jsMap]);

  useEffect(() => {
    const url = generatePreviewUrl(htmlCombined, cssCombined, jsCombined);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [htmlCombined, cssCombined, jsCombined]);

  useEffect(() => {
    return () => {
      dispatch(widgetTemplateDraftReset());
    };
  }, []);

  useEffect(() => {
    store.dispatch(
      getWidgetTemplateConfigurationsAction(widgetTemplateId, 'UI')
    );
  }, [widgetTemplateId, widgetTemplateDraft.draftId]);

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
          displaysOption={displaysOption}
          setDisplaysOption={setDisplaysOption}
          widgetTemplateId={widgetTemplateId}
          widgetTemplateFiles={widgetTemplateFiles}
          widgetTemplateDraft={widgetTemplateDraft}
          departmentId={departmentId}
          openInfoModal={openInfoModal}
          setOpenInfoModal={setOpenInfoModal}
          isNew={false}
          htmlMap={htmlMap}
          cssMap={cssMap}
          jsMap={jsMap}
        />
        {((widgetTemplateConfigurations?.sections?.length ?? 0) > 0 ||
          (widgetTemplateDraftMappings?.mappings?.length ?? 0) > 0) && (
          <WidgetSettingsBuilder
            widgetTemplateDraftId={widgetTemplateDraft.draftId}
            widgetTemplateId={widgetTemplateId}
            departmentId={departmentId}
          />
        )}
        {modeMapping && <MappingEditor close={() => setModeMapping(false)} />}
        {displaysOption ? (
          <MultipleEditorWindows
            widgetTemplateFiles={widgetTemplateFiles}
            widgetTemplateDraft={widgetTemplateDraft}
            htmlMap={htmlMap}
            cssMap={cssMap}
            jsMap={jsMap}
            activeHtmlId={activeHtmlId}
            activeCssId={activeCssId}
            activeJsId={activeJsId}
            setHtmlMap={setHtmlMap}
            setCssMap={setCssMap}
            setJsMap={setJsMap}
            setActiveHtmlId={setActiveHtmlId}
            setActiveCssId={setActiveCssId}
            setActiveJsId={setActiveJsId}
            previewUrl={previewUrl}
          />
        ) : (
          <OneEditorWindow
            setEditorMode={setEditorMode}
            editorMode={editorMode}
            widgetTemplateFiles={widgetTemplateFiles}
            widgetTemplateDraft={widgetTemplateDraft}
            setEditorType={setEditorType}
            editorType={editorType}
            htmlMap={htmlMap}
            cssMap={cssMap}
            jsMap={jsMap}
            setHtmlMap={setHtmlMap}
            setCssMap={setCssMap}
            setJsMap={setJsMap}
          />
        )}
      </Box>
    </FormProvider>
  );
}

// 'use client';

// import MappingEditor from '@/app/edit_widget/components/MappingEditor';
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
// import { State } from '@/src/store/initialState';
// import { store } from '@/src/store/store';
// import { TabMUIButton } from '@/src/styles/muiButtonStyles';
// import { TypographyMontserrat500 } from '@/src/styles/muiStyledGlobal';
// import { EAssetResourceType } from '@/types/apiTypes';
// import { Grid } from '@mui/material';
// import { Box, Stack } from '@mui/system';
// import { useSearchParams } from 'next/navigation';
// import { useEffect, useState } from 'react';
// import { FormProvider, useForm } from 'react-hook-form';
// import { useDispatch, useSelector } from 'react-redux';
// import { getWidgetTemplateDraftMappingsAction } from '@/src/store/actions/getWidgetTemplateDraftMappingsAction';
// import { getWidgetTemplateConfigurationsAction } from '@/src/store/actions/WidgetTemplateConfigurations/getWidgetTemplateConfigurationsAction';
// import { OneEditorWindow } from './components/OneEditorWindow';
// import { MultipleEditorWindows } from './components/MultipleEditorWindows';

// const generatePreviewUrl = (html: string, css: string, js: string) => {
//   const source = `
//     <!DOCTYPE html>
//     <html lang="en">
//     <head>
//       <meta charset="UTF-8">
//       <meta name="viewport" content="width=device-width, initial-scale=1.0">
//       <style>
//         body { margin: 0; padding: 20px; font-family: sans-serif; }
//         ${css}
//       </style>
//     </head>
//     <body>
//       ${html}
//       <script>
//         try {
//            // Ждем полной загрузки DOM
//            if (document.readyState === 'loading') {
//              document.addEventListener('DOMContentLoaded', function() {
//                ${js}
//              });
//            } else {
//              // Если уже загружено - запускаем сразу
//              (function() { ${js} })();
//            }
//         } catch (e) { console.error(e); }
//       </script>
//     </body>
//     </html>
//   `;
//   const blob = new Blob([source], { type: 'text/html' });
//   return URL.createObjectURL(blob);
// };

// export default function EditWidget() {
//   const dispatch = useDispatch();
//   const [jsContent, setJsContent] = useState<string>('');
//   const [cssContent, setCssContent] = useState<string>('');
//   const [htmlContent, setHtmlContent] = useState<string>('');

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

//   const methods = useForm({
//     defaultValues: {
//       items: []
//     }
//   });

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

//   useEffect(() => {
//     if (widgetTemplateDraft.draftId) {
//       store.dispatch(
//         getWidgetTemplateDraftMappingsAction(widgetTemplateDraft.draftId)
//       );
//     }
//   }, [widgetTemplateDraft.draftId]);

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

//   // Защита от удаления активного файла и сброс редактора/превью
//   useEffect(() => {
//     if (!widgetTemplateFiles) return;

//     // 1. Проверяем, существует ли текущий файл редактора
//     if (editorMode !== 'Visualization') {
//       const currentFileExists = widgetTemplateFiles.find(
//         (f) => f.id === editorMode
//       );
//       if (!currentFileExists) {
//         // Если файл удалили, переключаемся на визуализацию или первый доступный файл
//         setEditorMode('Visualization');
//         setEditorType('Visualization');
//         setActiveCode('');
//       }
//     }

//     // 2. Проверяем, существует ли текущий файл превью
//     if (previewFileId) {
//       const previewFileExists = widgetTemplateFiles.find(
//         (f) => f.id === previewFileId
//       );
//       if (!previewFileExists) {
//         setPreviewFileId(''); // Это запустит эффект №1 для выбора нового дефолтного файла
//         setHtmlContent('');
//         setCssContent('');
//         setJsContent('');
//       }
//     }
//   }, [widgetTemplateFiles, editorMode, previewFileId]);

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

//   // 3. Blob URL Generation
//   useEffect(() => {
//     const url = generatePreviewUrl(htmlContent, cssContent, jsContent);
//     setPreviewUrl(url);

//     // Очистка памяти
//     return () => URL.revokeObjectURL(url);
//   }, [htmlContent, cssContent, jsContent]);

//   const widgetTemplateFiles = useSelector(
//     (state: State) => state.widgetTemplateFiles
//   );

//   useEffect(() => {
//     if (widgetTemplateFiles) {
//       widgetTemplateFiles.map(async (file) => {
//         if (file.contentType === 'text/html') {
//           await getCodeFromWidgetTemplateFile(file.id, setHtmlContent);
//         }
//         if (file.contentType === 'text/css') {
//           await getCodeFromWidgetTemplateFile(file.id, setCssContent);
//         }
//         if (file.contentType === 'text/javascript') {
//           await getCodeFromWidgetTemplateFile(file.id, setJsContent);
//         }
//       });
//     }
//   }, [widgetTemplateFiles]);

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
//           displaysOption={displaysOption}
//           setDisplaysOption={setDisplaysOption}
//           svg={svg}
//           setSvg={setSvg}
//           html={htmlContent}
//           js={jsContent}
//           cssContent={cssContent}
//           widgetTemplateId={widgetTemplateId}
//           widgetTemplateFiles={filesToSave}
//           widgetTemplateDraft={widgetTemplateDraft}
//           departmentId={departmentId}
//           openInfoModal={openInfoModal}
//           setOpenInfoModal={setOpenInfoModal}
//           isNew={false}
//           htmlMap={htmlMap}
//           cssMap={cssMap}
//           jsMap={jsMap}
//         />

//         {((widgetTemplateConfigurations?.sections?.length ?? 0) > 0 ||
//           (widgetTemplateDraftMappings?.mappings?.length ?? 0) > 0) && (
//           <WidgetSettingsBuilder
//             widgetTemplateDraftId={widgetTemplateDraft.draftId}
//             widgetTemplateId={widgetTemplateId}
//             departmentId={departmentId}
//           />
//         )}
//         {modeMapping && <MappingEditor close={() => setModeMapping(false)} />}
//         {displaysOption ? (
//           <Box
//             sx={{
//               display: 'flex',
//               justifyContent: 'left',
//               margin: '0 40px 40px 40px',
//               width: 'calc(100% - 80px)',
//               height: '100%',

//               overflow: 'hidden'
//             }}
//           >
//             <Grid
//               sx={{
//                 display: 'grid',
//                 gridTemplateColumns: '1fr 1fr',
//                 width: '100%',
//                 gap: '14px'
//               }}
//             >
//               <Grid
//                 sx={{
//                   display: 'grid',
//                   gridTemplateRows: '1fr 1fr'
//                 }}
//               >
//                 <Grid
//                   sx={{
//                     display: 'grid',
//                     gridTemplateRows: '34px 1fr',
//                     width: '100%',
//                     height: '96.5%',
//                     gap: '4px'
//                   }}
//                 >
//                   <Stack
//                     flexDirection={'row'}
//                     gap={'2px'}
//                   >
//                     {widgetTemplateFiles
//                       .filter((file) => file.contentType === 'text/html')
//                       .map((file) => (
//                         <TabMUIButton
//                           key={file.id}
//                           selected={html === 1}
//                           onClick={() => setHtml(1)}
//                         >
//                           <HtmlIcon />
//                           <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
//                             {file.name}
//                           </TypographyMontserrat500>
//                         </TabMUIButton>
//                       ))}
//                   </Stack>
//                   <CodeMirrorComponentTiled
//                     language={'HTML'}
//                     visualistation={widgetTemplateDraft.htmlRootUrl}
//                     setJsContent={setJsContent}
//                     setCssContent={setCssContent}
//                     setHtmlContent={setHtmlContent}
//                     editorType='text/html'
//                     codeInFile={htmlContent}
//                   />
//                 </Grid>
//                 <Grid
//                   sx={{
//                     display: 'grid',
//                     gridTemplateRows: '34px 1fr',
//                     width: '100%',
//                     height: '96.5%',
//                     gap: '4px'
//                   }}
//                 >
//                   <Stack
//                     flexDirection={'row'}
//                     gap={'2px'}
//                   >
//                     {widgetTemplateFiles
//                       .filter((file) => file.contentType === 'text/css')
//                       .map((file) => (
//                         <TabMUIButton
//                           key={file.id}
//                           selected={html === 1}
//                           onClick={() => setCss(1)}
//                         >
//                           <CssIcon />
//                           <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
//                             {file.name}
//                           </TypographyMontserrat500>
//                         </TabMUIButton>
//                       ))}
//                   </Stack>

//                   <CodeMirrorComponentTiled
//                     language={'CSS'}
//                     setJsContent={setJsContent}
//                     setCssContent={setCssContent}
//                     setHtmlContent={setHtmlContent}
//                     visualistation={widgetTemplateDraft.htmlRootUrl}
//                     codeInFile={cssContent}
//                     editorType='text/css'
//                   />
//                 </Grid>
//               </Grid>
//               <Grid
//                 sx={{
//                   display: 'grid',
//                   gridTemplateRows: '1fr 1fr'
//                 }}
//               >
//                 <Grid
//                   sx={{
//                     display: 'grid',
//                     gridTemplateRows: '34px 1fr',
//                     width: '100%',
//                     height: '96.5%',
//                     gap: '4px'
//                   }}
//                 >
//                   <Stack
//                     flexDirection={'row'}
//                     gap={'2px'}
//                   >
//                     {widgetTemplateFiles
//                       .filter((file) => file.contentType === 'text/javascript')
//                       .map((file) => (
//                         <TabMUIButton
//                           key={file.id}
//                           selected={html === 1}
//                           onClick={() => setCss(1)}
//                         >
//                           <JavascriptIcon />
//                           <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
//                             {file.name}
//                           </TypographyMontserrat500>
//                         </TabMUIButton>
//                       ))}
//                   </Stack>

//                   <CodeMirrorComponentTiled
//                     language={'JavaScript'}
//                     setJsContent={setJsContent}
//                     setCssContent={setCssContent}
//                     setHtmlContent={setHtmlContent}
//                     visualistation={widgetTemplateDraft.htmlRootUrl}
//                     codeInFile={jsContent}
//                     editorType='text/javascript'
//                   />
//                 </Grid>
//                 <Grid
//                   sx={{
//                     display: 'grid',
//                     gridTemplateRows: '34px 1fr',
//                     width: '100%',
//                     height: '96.5%',
//                     gap: '4px'
//                   }}
//                 >
//                   <Stack flexDirection={'row'}>
//                     <TabSign
//                       TabName='Visualization'
//                       useInTile
//                     />
//                   </Stack>
//                   <Stack
//                     flexDirection={'row'}
//                     sx={{
//                       backgroundColor: '#10161C80',
//                       borderRadius: '6px',
//                       overflow: 'hidden'
//                     }}
//                   >
//                     <iframe
//                       height={'100%'}
//                       width={'100%'}
//                       src={widgetTemplateDraft.htmlRootUrl}
//                       onLoad={() => console.log('wait')}
//                       style={{ border: 'none' }}
//                     />
//                   </Stack>
//                 </Grid>
//               </Grid>
//             </Grid>
//           </Box>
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
//                     sx={{
//                       padding: '0 12px',
//                       alignItems: 'center'
//                     }}
//                   >
//                     <TypographyMontserrat500 fontSize={'16px'}>
//                       Widget code
//                     </TypographyMontserrat500>
//                   </Stack>
//                   <Stack
//                     flexDirection={'row'}
//                     sx={{
//                       height: '34px',
//                       padding: '4px 4px 0px 4px',
//                       gap: '4px'
//                     }}
//                   >
//                     {widgetTemplateFiles?.map((file) => (
//                       <TabMUIButton
//                         key={file.id}
//                         selected={editorMode === file.id}
//                         onClick={async () => {
//                           setEditorMode(file.id);
//                           setEditorType(file.contentType);
//                         }}
//                       >
//                         {file.contentType === 'text/html' ? <HtmlIcon /> : null}
//                         {file.contentType === 'text/javascript' ? (
//                           <JavascriptIcon />
//                         ) : null}
//                         {file.contentType === 'text/css' ? <CssIcon /> : null}
//                         <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
//                           {file.name}
//                         </TypographyMontserrat500>
//                       </TabMUIButton>
//                     ))}
//                     <TabMUIButton
//                       selected={editorMode === 'Visualization'}
//                       onClick={() => {
//                         setEditorMode('Visualization');
//                         setEditorType('Visualization');
//                       }}
//                     >
//                       <TypographyMontserrat500 sx={{ fontSize: '14px' }}>
//                         Visualization
//                       </TypographyMontserrat500>
//                     </TabMUIButton>
//                   </Stack>
//                   <Stack
//                     sx={{
//                       borderTop: '1px solid #FFFFFF26',
//                       // width: 'calc(100% - 40px)',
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
//                       <CodeMirrorComponent
//                         visualistation={
//                           previewUrl || widgetTemplateDraft.htmlRootUrl
//                         }
//                         language={editorMode}
//                         editorType={editorType}
//                         tiled={false}
//                         codeInFile={
//                           editorType === 'text/html'
//                             ? htmlContent
//                             : editorType === 'text/css'
//                               ? cssContent
//                               : jsContent
//                         }
//                         setJsContent={setJsContent}
//                         setCssContent={setCssContent}
//                         setHtmlContent={setHtmlContent}
//                         widgetTemplateDraft={widgetTemplateDraft}
//                         widgetTemplateFiles={widgetTemplateFiles}
//                       />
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
