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
  widgetTemplateFiles: any[];
  groups: any;
  getEditorCode: () => { html: string; css: string; js: string };
  formatCode: (code: string, type: 'html' | 'css' | 'js') => string;
  setIsSaving: (saving: boolean) => void;
  router: any;
}

export const useWidgetSave = (props: UseWidgetSaveProps) => {
  const {
    departmentId,
    widgetTemplateDraftId,
    name,
    description,
    widgetTemplateDraft,
    widgetTemplateFiles,
    groups,
    getEditorCode,
    formatCode,
    setIsSaving,
    router
  } = props;

  const handleCreateWidgetTemplate = useCallback(async () => {
    // Проверка на серверный рендеринг
    if (typeof window === 'undefined') {
      return;
    }

    if (!departmentId || !name?.trim() || !widgetTemplateDraftId) {
      store.dispatch(
        openSnackBarAction(SnackType.warning, 'Enter a widget name!', true)
      );
      return;
    }

    setIsSaving(true);

    try {
      const { html, css, js } = getEditorCode();

      if (!html || html.length < 100) {
        throw new Error('No meaningful HTML content to save');
      }

      const formattedHtml = formatCode(html, 'html');
      const formattedCss = formatCode(css, 'css');
      const formattedJs = formatCode(js, 'js');

      const groupId =
        widgetTemplateDraft.groupId || groups.content?.[0]?.id || '';

      if (!widgetTemplateFiles || widgetTemplateFiles.length === 0) {
        throw new Error('No files found in Redux state');
      }

      const uploadPromises = widgetTemplateFiles.map(async (file) => {
        let content = '';

        if (file.contentType === 'text/html') {
          content = formattedHtml;
        } else if (file.contentType === 'text/javascript') {
          content = formattedJs;
        } else if (file.contentType === 'text/css') {
          content = formattedCss;
        } else {
          return true;
        }

        const effectiveSourceId =
          widgetTemplateDraft.sourceId || widgetTemplateDraftId;

        await uploadWidgetTemplateFileRequest(
          content,
          widgetTemplateDraftId,
          file.contentType,
          file.name,
          file.path,
          effectiveSourceId
        );
        return true;
      });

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

      const successMessage = `Widget template успешно создан и опубликован!`;

      const editor = (window as any).editor;

      editor.Modal.open({
        title: 'Успех',
        content: successMessage
      });

      router.push(sanitizePath(`/widgets?departmentId=${departmentId}`));
    } catch (error: any) {
      const editor = (window as any).editor;
      editor.Modal.open({
        title: 'Ошибка',
        content: `Ошибка при создании widget template: ${error.message}`
      });
    } finally {
      setIsSaving(false);
    }
  }, [
    departmentId,
    widgetTemplateDraftId,
    name,
    description,
    widgetTemplateDraft,
    widgetTemplateFiles,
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
