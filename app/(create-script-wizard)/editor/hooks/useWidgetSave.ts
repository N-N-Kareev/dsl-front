import { useCallback } from 'react';
import { store } from '@/src/store/store';
import { updateWidgetTemplateDraft } from '@/src/store/actions/updateWidgetTemplateDraft';
import { uploadWidgetTemplateFileRequest } from '@/src/requests/uploadWidgetTemplateFileRequest';
import { openSnackBarAction } from '@/src/store/actions/openSnackBar';
import { SnackType } from '@/src/store/counter/snackBarSlice';
import { sanitizePath } from '@/src/helpers/basePrefix';

interface UseWidgetSaveProps {
  departmentId: string;
  widgetTemplateDraftId: string;
  name: string;
  description: string;
  widgetTemplateDraft: any;
  widgetTemplateFiles: any[]; // Список существующих файлов (дефолтных)
  groups: any;
  // Важно: getEditorCode должен возвращать currentPageId
  getEditorCode: () => {
    html: string;
    css: string;
    js: string;
    pages: Array<{ id: string; name: string; html: string; css?: string }>;
    currentPageId?: string;
  };
  formatCode: (code: string, type: 'html' | 'css' | 'js') => string;
  setIsSaving: (saving: boolean) => void;
  router: any;
}

const showToast = (message: string, type: 'success' | 'error' = 'success') => {
  // ... (ваш код тоста) ...
  let toastContainer = document.getElementById('gjs-custom-toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'gjs-custom-toast-container';
    Object.assign(toastContainer.style, {
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      zIndex: '10000',
      pointerEvents: 'none'
    });
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  Object.assign(toast.style, {
    backgroundColor: type === 'success' ? '#10161C' : '#d32f2f',
    color: '#fff',
    padding: '16px 24px',
    borderRadius: '8px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
    border: '1px solid rgba(255,255,255,0.1)',
    fontFamily: 'Montserrat, sans-serif',
    fontSize: '14px',
    fontWeight: '500',
    opacity: '0',
    transform: 'translateX(100%)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    pointerEvents: 'auto',
    minWidth: '300px',
    display: 'flex',
    alignItems: 'center'
  });

  toast.innerHTML = `<span>${message}</span>`;
  toastContainer.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';

    setTimeout(() => {
      if (toast.parentNode) toast.remove();
      if (toastContainer && toastContainer.childNodes.length === 0) {
        toastContainer.remove();
      }
    }, 300);
  }, 3000);
};

export const useWidgetSave = (props: UseWidgetSaveProps) => {
  const {
    departmentId,
    widgetTemplateDraftId,
    name,
    description,
    widgetTemplateDraft,
    widgetTemplateFiles, // Здесь лежат дефолтные index.html, index.css и т.д.
    groups,
    getEditorCode,
    formatCode,
    setIsSaving,
    router
  } = props;

  const handleCreateWidgetTemplate = useCallback(async () => {
    if (typeof window === 'undefined') return;

    if (!departmentId || !name?.trim() || !widgetTemplateDraftId) {
      store.dispatch(
        openSnackBarAction(SnackType.warning, 'Enter a widget name!', true)
      );
      return;
    }

    setIsSaving(true);

    try {
      const { html, css, js, pages, currentPageId } = getEditorCode();

      if ((!pages || pages.length === 0) && (!html || html.length < 10)) {
        throw new Error('No content to save');
      }

      const formattedGlobalJs = formatCode(js, 'js');
      const groupId =
        widgetTemplateDraft.groupId || groups.content?.[0]?.id || '';
      const effectiveSourceId =
        widgetTemplateDraft.sourceId || widgetTemplateDraftId;

      const uploadPromises: Promise<any>[] = [];

      // Функция для поиска УЖЕ СУЩЕСТВУЮЩЕГО файла (чтобы взять его ID и PATH)
      const findExistingFile = (fileName: string) => {
        if (!widgetTemplateFiles) return null;
        return widgetTemplateFiles.find((f) => f.name === fileName);
      };

      if (pages && pages.length > 0) {
        pages.forEach((page) => {
          // 1. Определяем имя файла
          const isCurrentPage = currentPageId && page.id === currentPageId;

          let baseName = '';
          if (isCurrentPage) {
            baseName = 'index'; // Текущая страница -> ВСЕГДА index
          } else {
            baseName = page.name
              ? page.name
                  .trim()
                  .toLowerCase()
                  .replace(/[^a-z0-9]/g, '-')
              : `page-${page.id}`;
          }

          const htmlFileName = `${baseName}.html`;
          const cssFileName = `${baseName}.css`;
          const jsFileName = `${baseName}.js`;

          const pageRawCss = page.css || css;
          const formattedPageCss = formatCode(pageRawCss, 'css');

          // --- 2. Логика загрузки (Обновление или Создание) ---

          // Хелпер загрузки, который сам решает: обновлять (если нашли файл) или создавать
          const uploadOrUpdate = (
            content: string,
            fileName: string,
            contentType: string,
            defaultPath: string
          ) => {
            const existingFile = findExistingFile(fileName);

            // Если файл уже есть (например, index.html), мы используем ЕГО путь и ЕГО id.
            // Это предотвращает создание дубликатов в другой папке.
            const path = existingFile ? existingFile.path : defaultPath;
            const fileId = existingFile ? existingFile.id : undefined;

            uploadPromises.push(
              uploadWidgetTemplateFileRequest(
                content,
                widgetTemplateDraftId,
                contentType,
                fileName,
                path,
                effectiveSourceId
              )
            );
          };

          // --- CSS ---
          if (isCurrentPage || formattedPageCss.length > 0) {
            uploadOrUpdate(formattedPageCss, cssFileName, 'text/css', '/css');
          }

          // --- JS ---
          if (isCurrentPage || formattedGlobalJs.length > 0) {
            uploadOrUpdate(
              formattedGlobalJs,
              jsFileName,
              'text/javascript',
              '/js'
            );
          }

          // --- HTML ---
          const rawHtml = formatCode(page.html, 'html');

          const hasCss = isCurrentPage || formattedPageCss.length > 0;
          const hasJs = isCurrentPage || formattedGlobalJs.length > 0;

          // Формируем ссылки. Обратите внимание: пути в href зависят от структуры папок.
          // Если index.html лежит в корне (/), а css в /css, то путь 'css/index.css'.
          // Если index.html в /html, то путь '../css/index.css'.
          // Для надежности часто используют относительные пути, но здесь оставим как было,
          // предполагая стандартную структуру.
          const cssLink = hasCss
            ? `<link rel="stylesheet" href="../css/${cssFileName}">`
            : '';
          const jsScript = hasJs
            ? `<script src="../js/${jsFileName}"></script>`
            : '';

          const fullPageContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${page.name}</title>
    ${cssLink}
</head>
<body>
    ${rawHtml}
    ${jsScript}
</body>
</html>`;

          uploadOrUpdate(fullPageContent, htmlFileName, 'text/html', '/html');
        });
      }

      await Promise.all(uploadPromises);

      await store.dispatch(
        updateWidgetTemplateDraft(
          widgetTemplateDraftId,
          name.trim(),
          (description || '').trim(),
          departmentId,
          groupId,
          true
        )
      );

      showToast(`Widget template successfully saved!`, 'success');

      setTimeout(() => {
        router.push(sanitizePath(`/widgets?departmentId=${departmentId}`));
      }, 1000);
    } catch (error: any) {
      showToast(`Error creating widget template: ${error.message}`, 'error');
    } finally {
      setIsSaving(false);
    }
  }, [
    departmentId,
    widgetTemplateDraftId,
    name,
    description,
    widgetTemplateDraft,
    widgetTemplateFiles, // Обязательно!
    groups,
    getEditorCode,
    formatCode,
    setIsSaving,
    router
  ]);

  return {
    handleCreateWidgetTemplate
  };
};

// import { useCallback } from 'react';
// import { store } from '@/src/store/store';
// import { updateWidgetTemplateDraft } from '@/src/store/actions/updateWidgetTemplateDraft';
// import { uploadWidgetTemplateFileRequest } from '@/src/requests/uploadWidgetTemplateFileRequest';
// import { openSnackBarAction } from '@/src/store/actions/openSnackBar';
// import { SnackType } from '@/src/store/counter/snackBarSlice';
// import { sanitizePath } from '@/src/helpers/basePrefix';

// interface UseWidgetSaveProps {
//   departmentId: string;
//   widgetTemplateDraftId: string;
//   name: string;
//   description: string;
//   widgetTemplateDraft: any;
//   widgetTemplateFiles: any[];
//   groups: any;
//   getEditorCode: () => {
//     html: string;
//     css: string;
//     js: string;
//     pages: Array<{ id: string; name: string; html: string }>;
//   };
//   formatCode: (code: string, type: 'html' | 'css' | 'js') => string;
//   setIsSaving: (saving: boolean) => void;
//   router: any;
// }

// const showToast = (message: string, type: 'success' | 'error' = 'success') => {
//   let toastContainer = document.getElementById('gjs-custom-toast-container');
//   if (!toastContainer) {
//     toastContainer = document.createElement('div');
//     toastContainer.id = 'gjs-custom-toast-container';
//     Object.assign(toastContainer.style, {
//       position: 'fixed',
//       bottom: '24px',
//       right: '24px',
//       display: 'flex',
//       flexDirection: 'column',
//       gap: '12px',
//       zIndex: '10000',
//       pointerEvents: 'none'
//     });
//     document.body.appendChild(toastContainer);
//   }

//   const toast = document.createElement('div');
//   Object.assign(toast.style, {
//     backgroundColor: type === 'success' ? '#10161C' : '#d32f2f',
//     color: '#fff',
//     padding: '16px 24px',
//     borderRadius: '8px',
//     boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
//     border: '1px solid rgba(255,255,255,0.1)',
//     fontFamily: 'Montserrat, sans-serif',
//     fontSize: '14px',
//     fontWeight: '500',
//     opacity: '0',
//     transform: 'translateX(100%)',
//     transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
//     pointerEvents: 'auto',
//     minWidth: '300px',
//     display: 'flex',
//     alignItems: 'center'
//   });

//   toast.innerHTML = `<span>${message}</span>`;
//   toastContainer.appendChild(toast);

//   requestAnimationFrame(() => {
//     toast.style.opacity = '1';
//     toast.style.transform = 'translateX(0)';
//   });

//   setTimeout(() => {
//     toast.style.opacity = '0';
//     toast.style.transform = 'translateY(20px)';

//     setTimeout(() => {
//       if (toast.parentNode) toast.remove();
//       if (toastContainer && toastContainer.childNodes.length === 0) {
//         toastContainer.remove();
//       }
//     }, 300);
//   }, 3000);
// };

// export const useWidgetSave = (props: UseWidgetSaveProps) => {
//   const {
//     departmentId,
//     widgetTemplateDraftId,
//     name,
//     description,
//     widgetTemplateDraft,
//     groups,
//     getEditorCode,
//     formatCode,
//     setIsSaving,
//     router
//   } = props;

//   const handleCreateWidgetTemplate = useCallback(async () => {
//     if (typeof window === 'undefined') return;

//     if (!departmentId || !name?.trim() || !widgetTemplateDraftId) {
//       store.dispatch(
//         openSnackBarAction(SnackType.warning, 'Enter a widget name!', true)
//       );
//       return;
//     }

//     setIsSaving(true);

//     try {
//       const { html, css, js, pages } = getEditorCode();

//       // Проверка на наличие контента
//       if ((!pages || pages.length === 0) && (!html || html.length < 10)) {
//         throw new Error('No content to save');
//       }

//       // Форматируем глобальные стили и скрипты
//       const formattedCss = formatCode(css, 'css');
//       const formattedJs = formatCode(js, 'js');

//       const groupId =
//         widgetTemplateDraft.groupId || groups.content?.[0]?.id || '';
//       const effectiveSourceId =
//         widgetTemplateDraft.sourceId || widgetTemplateDraftId;

//       const uploadPromises: Promise<any>[] = [];

//       if (pages && pages.length > 0) {
//         // --- МНОГОСТРАНИЧНЫЙ РЕЖИМ ---
//         pages.forEach((page) => {
//           // ИЗМЕНЕНИЕ: Убрана проверка index === 0.
//           // Теперь имя ВСЕГДА берется из названия страницы.
//           // Если имя пустое (что вряд ли), fallback на 'page-{id}'
//           const safeName = page.name
//             ? page.name
//                 .trim()
//                 .toLowerCase()
//                 .replace(/[^a-z0-9]/g, '-')
//             : `page-${page.id}`;

//           const baseName = safeName || 'untitled-page';

//           const htmlFileName = `${baseName}.html`;
//           const cssFileName = `${baseName}.css`;
//           const jsFileName = `${baseName}.js`;

//           // 2. Создаем CSS файл для страницы
//           uploadPromises.push(
//             uploadWidgetTemplateFileRequest(
//               formattedCss,
//               widgetTemplateDraftId,
//               'text/css',
//               cssFileName,
//               '/css',
//               effectiveSourceId
//             )
//           );

//           // 3. Создаем JS файл для страницы
//           uploadPromises.push(
//             uploadWidgetTemplateFileRequest(
//               formattedJs,
//               widgetTemplateDraftId,
//               'text/javascript',
//               jsFileName,
//               '/js',
//               effectiveSourceId
//             )
//           );

//           // 4. Создаем HTML файл
//           const rawHtml = formatCode(page.html, 'html');

//           const fullPageContent = `<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>${page.name}</title>
//     <link rel="stylesheet" href="../css/${cssFileName}">
// </head>
// <body>
//     ${rawHtml}
//     <script src="../js/${jsFileName}"></script>
// </body>
// </html>`;

//           uploadPromises.push(
//             uploadWidgetTemplateFileRequest(
//               fullPageContent,
//               widgetTemplateDraftId,
//               'text/html',
//               htmlFileName,
//               '/html',
//               effectiveSourceId
//             )
//           );
//         });
//       } else {
//         const baseName = 'home-page';
//         const formattedHtml = formatCode(html, 'html');
//         uploadPromises.push(
//           uploadWidgetTemplateFileRequest(
//             formattedCss,
//             widgetTemplateDraftId,
//             'text/css',
//             `${baseName}.css`,
//             '/css',
//             effectiveSourceId
//           )
//         );

//         uploadPromises.push(
//           uploadWidgetTemplateFileRequest(
//             formattedJs,
//             widgetTemplateDraftId,
//             'text/javascript',
//             `${baseName}.js`,
//             '/js',
//             effectiveSourceId
//           )
//         );

//         const fullFallbackContent = `<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Widget</title>
//     <link rel="stylesheet" href="../css/${baseName}.css">
// </head>
// <body>
//     ${formattedHtml}
//     <script src="../js/${baseName}.js"></script>
// </body>
// </html>`;

//         uploadPromises.push(
//           uploadWidgetTemplateFileRequest(
//             fullFallbackContent,
//             widgetTemplateDraftId,
//             'text/html',
//             `${baseName}.html`,
//             '/html',
//             effectiveSourceId
//           )
//         );
//       }

//       await Promise.all(uploadPromises);

//       await store.dispatch(
//         updateWidgetTemplateDraft(
//           widgetTemplateDraftId,
//           name.trim(),
//           (description || '').trim(),
//           departmentId,
//           groupId,
//           true
//         )
//       );

//       const successMessage = `Widget template successfully created and published!`;
//       showToast(successMessage, 'success');

//       setTimeout(() => {
//         router.push(sanitizePath(`/widgets?departmentId=${departmentId}`));
//       }, 1000);
//     } catch (error: any) {
//       showToast(`Error creating widget template: ${error.message}`, 'error');
//     } finally {
//       setIsSaving(false);
//     }
//   }, [
//     departmentId,
//     widgetTemplateDraftId,
//     name,
//     description,
//     widgetTemplateDraft,
//     groups,
//     getEditorCode,
//     formatCode,
//     setIsSaving,
//     router
//   ]);

//   return {
//     handleCreateWidgetTemplate
//   };
// };
