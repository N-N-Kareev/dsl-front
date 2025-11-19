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

      // Безопасное использование window.editor
      if (window.editor) {
        window.editor.Modal.open({
          title: 'Успех',
          content: successMessage
        });
      }

      router.push(sanitizePath(`/widgets?departmentId=${departmentId}`));
    } catch (error: any) {
      // Безопасное использование window.editor
      if (window.editor) {
        window.editor.Modal.open({
          title: 'Ошибка',
          content: `Ошибка при создании widget template: ${error.message}`
        });
      }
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
//   getEditorCode: () => { html: string; css: string; js: string };
//   formatCode: (code: string, type: 'html' | 'css' | 'js') => string;
//   setIsSaving: (saving: boolean) => void;
//   router: any;
// }

// export const useWidgetSave = (props: UseWidgetSaveProps) => {
//   const {
//     departmentId,
//     widgetTemplateDraftId,
//     name,
//     description,
//     widgetTemplateDraft,
//     widgetTemplateFiles,
//     groups,
//     getEditorCode,
//     formatCode,
//     setIsSaving,
//     router
//   } = props;

//   const handleCreateWidgetTemplate = useCallback(async () => {
//     if (!departmentId || !name?.trim() || !widgetTemplateDraftId) {
//       store.dispatch(
//         openSnackBarAction(SnackType.warning, 'Enter a widget name!', true)
//       );
//       return;
//     }

//     setIsSaving(true);

//     try {
//       const { html, css, js } = getEditorCode();

//       if (!html || html.length < 100) {
//         throw new Error('No meaningful HTML content to save');
//       }

//       const formattedHtml = formatCode(html, 'html');
//       const formattedCss = formatCode(css, 'css');
//       const formattedJs = formatCode(js, 'js');

//       const groupId =
//         widgetTemplateDraft.groupId || groups.content?.[0]?.id || '';

//       if (!widgetTemplateFiles || widgetTemplateFiles.length === 0) {
//         throw new Error('No files found in Redux state');
//       }

//       const uploadPromises = widgetTemplateFiles.map(async (file) => {
//         let content = '';

//         if (file.contentType === 'text/html') {
//           content = formattedHtml;
//         } else if (file.contentType === 'text/javascript') {
//           content = formattedJs;
//         } else if (file.contentType === 'text/css') {
//           content = formattedCss;
//         } else {
//           return true;
//         }

//         const effectiveSourceId =
//           widgetTemplateDraft.sourceId || widgetTemplateDraftId;

//         await uploadWidgetTemplateFileRequest(
//           content,
//           widgetTemplateDraftId,
//           file.contentType,
//           file.name,
//           file.path,
//           effectiveSourceId
//         );
//         return true;
//       });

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

//       const successMessage = `Widget template успешно создан и опубликован!`;

//       if ((window as any).editor) {
//         (window as any).editor.Modal.open({
//           title: 'Успех',
//           content: successMessage
//         });
//       }

//       router.push(sanitizePath(`/widgets?departmentId=${departmentId}`));
//     } catch (error: any) {
//       if ((window as any).editor) {
//         (window as any).editor.Modal.open({
//           title: 'Ошибка',
//           content: `Ошибка при создании widget template: ${error.message}`
//         });
//       }
//     } finally {
//       setIsSaving(false);
//     }
//   }, [
//     departmentId,
//     widgetTemplateDraftId,
//     name,
//     description,
//     widgetTemplateDraft,
//     widgetTemplateFiles,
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
