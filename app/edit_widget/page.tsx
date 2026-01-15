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
  if (!html) return '';

  // КРИТИЧНО: Скрипт для перехвата кликов по ссылкам и навигации
  const navigationScript = `
    <script>
      // Перехватываем клики по ссылкам для навигации между страницами
      document.addEventListener('click', function(e) {
        const link = e.target.closest('a');
        if (link) {
          // Проверяем атрибут data-href для навигации между страницами
          const target = link.getAttribute('data-href');
          
          if (target) {
            e.preventDefault();
            e.stopPropagation();
            
            // Отправляем сообщение родительскому окну
            window.parent.postMessage({ 
              type: 'NAVIGATE_TO_FILE', 
              target: target 
            }, '*');
            
            console.log('📤 Navigation request sent:', target);
          }
        }
      }, true); // true = capturing phase для более надёжного перехвата
    </script>
  `;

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
      <script href='wz.js'></script>
    </head>
    <body>
      ${html}
      ${navigationScript}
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
          console.error('JS execution error:', e);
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

  // Загрузка контента файлов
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

      // Устанавливаем активные файлы по умолчанию
      if (file.contentType === 'text/html' && !activeHtmlId) {
        // Приоритет для index.html
        if (file.name === 'index.html') {
          setActiveHtmlId(file.id);
        } else if (!activeHtmlId) {
          setActiveHtmlId(file.id);
        }
      }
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

  // КРИТИЧНО: Обработчик навигации между страницами
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Проверка типа сообщения
      if (event.data?.type === 'NAVIGATE_TO_FILE' && widgetTemplateFiles) {
        const target = event.data.target;
        console.log('📥 Navigation message received:', target);

        // Ищем файл по имени или ID
        let foundFile = widgetTemplateFiles.find(
          (f) => f.id === target || f.name === target
        );

        // Если передан slug без расширения (например, "about-page"), добавляем .html
        if (
          !foundFile &&
          typeof target === 'string' &&
          !target.endsWith('.html')
        ) {
          foundFile = widgetTemplateFiles.find(
            (f) => f.name === `${target}.html` || f.name === target
          );
        }

        if (foundFile && foundFile.contentType === 'text/html') {
          console.log('✅ Navigating to:', foundFile.name);

          // КРИТИЧНО: Обновляем активный HTML файл для превью
          setActiveHtmlId(foundFile.id);

          // Находим соответствующие CSS и JS файлы
          const baseName =
            foundFile.name.substring(0, foundFile.name.lastIndexOf('.')) ||
            foundFile.name;

          const cssFile = widgetTemplateFiles.find(
            (f) => f.name === `${baseName}.css` && f.contentType === 'text/css'
          );
          const jsFile = widgetTemplateFiles.find(
            (f) =>
              f.name === `${baseName}.js` && f.contentType === 'text/javascript'
          );

          if (cssFile) setActiveCssId(cssFile.id);
          if (jsFile) setActiveJsId(jsFile.id);
        } else {
          console.warn(
            '⚠️ Navigation failed: File not found for target:',
            target
          );
        }
      }
    };

    window.addEventListener('message', handleMessage);
    console.log('👂 Message listener attached');

    return () => {
      window.removeEventListener('message', handleMessage);
      console.log('🔇 Message listener removed');
    };
  }, [widgetTemplateFiles, activeHtmlId]);

  // Комбинируем контент для превью на основе активных файлов
  const htmlCombined = useMemo(
    () => (activeHtmlId ? htmlMap[activeHtmlId] || '' : ''),
    [htmlMap, activeHtmlId]
  );

  const cssCombined = useMemo(
    () => (activeCssId ? cssMap[activeCssId] || '' : ''),
    [cssMap, activeCssId]
  );

  const jsCombined = useMemo(
    () => (activeJsId ? jsMap[activeJsId] || '' : ''),
    [jsMap, activeJsId]
  );

  // Генерация preview URL
  useEffect(() => {
    if (!htmlCombined) {
      setPreviewUrl('');
      return;
    }

    const url = generatePreviewUrl(htmlCombined, cssCombined, jsCombined);
    setPreviewUrl(url);

    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [htmlCombined, cssCombined, jsCombined]);

  useEffect(() => {
    return () => {
      dispatch(widgetTemplateDraftReset());
    };
  }, [dispatch]);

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
            previewUrl={previewUrl}
          />
        )}
      </Box>
    </FormProvider>
  );
}

// 'use client';

// import MappingEditor from '@/app/edit_widget/components/MappingEditor';
// import WidgetEditorSubHeader from '@/src/components/AllSubHeaders/WidgetEditorSubHeader/WidgetEditorSubHeader';
// import WidgetSettingsBuilder from '@/src/components/WidgetSettingsBuilder/WidgetSettingsBuilder';
// import { getCodeFromWidgetTemplateFile } from '@/src/requests/getCodeFromWidgetTemplateFile';
// import { createWidgetTemplateDraft } from '@/src/store/actions/createWidgetTemplateDraft';
// import { getGroupsAction } from '@/src/store/actions/getGroupsAction';
// import { getWidgetTemplateFiles } from '@/src/store/actions/getWidgetTemplateFiles';
// import { widgetTemplateDraftReset } from '@/src/store/counter/widgetTemplateDraftSlice';
// import { State } from '@/src/store/initialState';
// import { store } from '@/src/store/store';
// import { Box } from '@mui/system';
// import { useSearchParams } from 'next/navigation';
// import { useEffect, useMemo, useState } from 'react';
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
//       <meta charset="UTF-8" />
//       <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//       <style>
//         body { margin: 0; padding: 20px; font-family: sans-serif; }
//         ${css}
//       </style>
//     </head>
//     <body>
//       ${html}
//       <script>
//         try {
//           if (document.readyState === 'loading') {
//             document.addEventListener('DOMContentLoaded', function () {
//               ${js}
//             });
//           } else {
//             (function () { ${js} })();
//           }
//         } catch (e) {
//           console.error(e);
//         }
//       </script>
//     </body>
//     </html>
//   `;
//   const blob = new Blob([source], { type: 'text/html' });
//   return URL.createObjectURL(blob);
// };

// export default function EditWidget() {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();

//   const [displaysOption, setDisplaysOption] = useState(false);
//   const [editorMode, setEditorMode] = useState<string>('Visualization');
//   const [editorType, setEditorType] = useState<string>('Visualization');
//   const [modeMapping, setModeMapping] = useState(false);

//   const [name, setName] = useState('');
//   const [description, setDescription] = useState('');

//   const [widgetTemplateId, setWidgetTemplateId] = useState('');
//   const [departmentId, setDepartmentId] = useState('');
//   const [openInfoModal, setOpenInfoModal] = useState(false);
//   const [previewUrl, setPreviewUrl] = useState('');

//   const [htmlMap, setHtmlMap] = useState<Record<string, string>>({});
//   const [cssMap, setCssMap] = useState<Record<string, string>>({});
//   const [jsMap, setJsMap] = useState<Record<string, string>>({});

//   const [activeHtmlId, setActiveHtmlId] = useState<string | null>(null);
//   const [activeCssId, setActiveCssId] = useState<string | null>(null);
//   const [activeJsId, setActiveJsId] = useState<string | null>(null);

//   const methods = useForm({ defaultValues: { items: [] } });

//   const widgetTemplateFiles = useSelector(
//     (state: State) => state.widgetTemplateFiles
//   );
//   const widgetTemplateDraft = useSelector(
//     (state: State) => state.widgetTemplateDraft
//   );
//   const widgetTemplateConfigurations = useSelector(
//     (state: State) => state.widgetTemplateConfigurations
//   );
//   const widgetTemplateDraftMappings = useSelector(
//     (state: State) => state.widgetTemplateDraftMappings
//   );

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

//   useEffect(() => {
//     if (!widgetTemplateFiles?.length) return;

//     widgetTemplateFiles.forEach((file) => {
//       const setter =
//         file.contentType === 'text/html'
//           ? setHtmlMap
//           : file.contentType === 'text/css'
//             ? setCssMap
//             : file.contentType === 'text/javascript'
//               ? setJsMap
//               : null;

//       if (setter) {
//         getCodeFromWidgetTemplateFile(file.id, (code) => {
//           setter((prev) => ({
//             ...prev,
//             [file.id]: code as string
//           }));
//         });
//       }

//       if (file.contentType === 'text/html' && !activeHtmlId)
//         setActiveHtmlId(file.id);
//       if (file.contentType === 'text/css' && !activeCssId)
//         setActiveCssId(file.id);
//       if (file.contentType === 'text/javascript' && !activeJsId)
//         setActiveJsId(file.id);
//     });

//     if (editorMode === 'Visualization') {
//       const first = widgetTemplateFiles[0];
//       if (first) {
//         setEditorMode(first.id);
//         setEditorType(first.contentType);
//       }
//     }
//   }, [widgetTemplateFiles]);

//   const htmlCombined = useMemo(
//     () => Object.values(htmlMap).join('\n'),
//     [htmlMap]
//   );
//   const cssCombined = useMemo(() => Object.values(cssMap).join('\n'), [cssMap]);
//   const jsCombined = useMemo(() => Object.values(jsMap).join('\n'), [jsMap]);

//   useEffect(() => {
//     const url = generatePreviewUrl(htmlCombined, cssCombined, jsCombined);
//     setPreviewUrl(url);
//     return () => URL.revokeObjectURL(url);
//   }, [htmlCombined, cssCombined, jsCombined]);

//   useEffect(() => {
//     return () => {
//       dispatch(widgetTemplateDraftReset());
//     };
//   }, []);

//   useEffect(() => {
//     store.dispatch(
//       getWidgetTemplateConfigurationsAction(widgetTemplateId, 'UI')
//     );
//   }, [widgetTemplateId, widgetTemplateDraft.draftId]);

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
//           widgetTemplateId={widgetTemplateId}
//           widgetTemplateFiles={widgetTemplateFiles}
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
//           <MultipleEditorWindows
//             widgetTemplateFiles={widgetTemplateFiles}
//             widgetTemplateDraft={widgetTemplateDraft}
//             htmlMap={htmlMap}
//             cssMap={cssMap}
//             jsMap={jsMap}
//             activeHtmlId={activeHtmlId}
//             activeCssId={activeCssId}
//             activeJsId={activeJsId}
//             setHtmlMap={setHtmlMap}
//             setCssMap={setCssMap}
//             setJsMap={setJsMap}
//             setActiveHtmlId={setActiveHtmlId}
//             setActiveCssId={setActiveCssId}
//             setActiveJsId={setActiveJsId}
//             previewUrl={previewUrl}
//           />
//         ) : (
//           <OneEditorWindow
//             setEditorMode={setEditorMode}
//             editorMode={editorMode}
//             widgetTemplateFiles={widgetTemplateFiles}
//             widgetTemplateDraft={widgetTemplateDraft}
//             setEditorType={setEditorType}
//             editorType={editorType}
//             htmlMap={htmlMap}
//             cssMap={cssMap}
//             jsMap={jsMap}
//             setHtmlMap={setHtmlMap}
//             setCssMap={setCssMap}
//             setJsMap={setJsMap}
//           />
//         )}
//       </Box>
//     </FormProvider>
//   );
// }
