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

// Хелпер для создания всплывающего уведомления (Toast)
// Можно вынести эту функцию в отдельный файл utils/toast.ts для переиспользования
const showToast = (message: string, type: 'success' | 'error' = 'success') => {
  // 1. Ищем или создаем контейнер для тостов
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

  // 2. Создаем элемент уведомления
  const toast = document.createElement('div');
  Object.assign(toast.style, {
    backgroundColor: type === 'success' ? '#10161C' : '#d32f2f', // Темный для успеха, красный для ошибки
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

  // 3. Анимация появления
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(0)';
  });

  // 4. Удаление через 3 секунды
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

      // --- ЗАМЕНА MODAL НА TOAST ---
      const successMessage = `Widget template успешно создан и опубликован!`;
      showToast(successMessage, 'success');

      // Небольшая задержка перед редиректом, чтобы пользователь увидел тост
      setTimeout(() => {
        router.push(sanitizePath(`/widgets?departmentId=${departmentId}`));
      }, 1000);
    } catch (error: any) {
      // --- ЗАМЕНА MODAL НА TOAST ---
      showToast(
        `Ошибка при создании widget template: ${error.message}`,
        'error'
      );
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
