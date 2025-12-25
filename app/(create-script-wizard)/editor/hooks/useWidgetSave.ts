import { useCallback } from 'react';
import { store } from '@/src/store/store';
import { updateWidgetTemplateDraft } from '@/src/store/actions/updateWidgetTemplateDraft';
import { uploadWidgetTemplateFileRequest } from '@/src/requests/uploadWidgetTemplateFileRequest';
import { openSnackBarAction } from '@/src/store/actions/openSnackBar';
import { SnackType } from '@/src/store/counter/snackBarSlice';
import { sanitizePath } from '@/src/helpers/basePrefix';

// 1. Обновляем интерфейс пропсов
interface UseWidgetSaveProps {
  departmentId: string;
  widgetTemplateDraftId: string;
  name: string;
  description: string;
  widgetTemplateDraft: any;
  widgetTemplateFiles: any[];
  groups: any;
  // UPDATE: Добавляем pages в тип возвращаемого значения
  getEditorCode: () => {
    html: string;
    css: string;
    js: string;
    pages: Array<{ id: string; name: string; html: string }>;
  };
  formatCode: (code: string, type: 'html' | 'css' | 'js') => string;
  setIsSaving: (saving: boolean) => void;
  router: any;
}

const showToast = (message: string, type: 'success' | 'error' = 'success') => {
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
    widgetTemplateFiles,
    groups,
    getEditorCode,
    formatCode,
    setIsSaving,
    router
  } = props;

  const handleCreateWidgetTemplate = useCallback(async () => {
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
      // 2. Получаем pages вместе с остальным кодом
      const { html, css, js, pages } = getEditorCode();

      // Проверка только для первой страницы, чтобы не блокировать
      if (!pages || pages.length === 0) {
        if (!html || html.length < 10) throw new Error('No content to save');
      }

      const formattedCss = formatCode(css, 'css');
      const formattedJs = formatCode(js, 'js');

      const groupId =
        widgetTemplateDraft.groupId || groups.content?.[0]?.id || '';

      const effectiveSourceId =
        widgetTemplateDraft.sourceId || widgetTemplateDraftId;

      // 3. Формируем список файлов для загрузки
      // Нам нужно загрузить CSS и JS один раз (глобальные) + HTML для КАЖДОЙ страницы

      const uploadPromises: Promise<any>[] = [];

      // A. Global CSS
      uploadPromises.push(
        uploadWidgetTemplateFileRequest(
          formattedCss,
          widgetTemplateDraftId,
          'text/css',
          'style.css',
          '/css', // путь начинается со слеша
          effectiveSourceId
        )
      );

      // B. Global JS
      uploadPromises.push(
        uploadWidgetTemplateFileRequest(
          formattedJs,
          widgetTemplateDraftId,
          'text/javascript',
          'script.js',
          '/js', // путь начинается со слеша
          effectiveSourceId
        )
      );

      // C. HTML Pages
      if (pages && pages.length > 0) {
        pages.forEach((page) => {
          // ИСПРАВЛЕНО: Всегда используем имя страницы для имени файла
          const safeName = page.name
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '-');

          const fileName = `${safeName}.html`;

          const rawHtml = formatCode(page.html, 'html');

          // ИСПРАВЛЕНО: Оборачиваем HTML в полноценную структуру с подключением CSS/JS
          // Пути ../css/style.css предполагают структуру папок: /html/page.html и /css/style.css
          const fullPageContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${page.name}</title>
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>
    ${rawHtml}
    <script src="../js/script.js"></script>
</body>
</html>`;

          uploadPromises.push(
            uploadWidgetTemplateFileRequest(
              fullPageContent,
              widgetTemplateDraftId,
              'text/html',
              fileName,
              '/html', // путь или папка для html
              effectiveSourceId
            )
          );
        });
      } else {
        // Fallback для старого поведения (если pages пустой) - сохраняем просто index.html
        const formattedHtml = formatCode(html, 'html');

        const fullFallbackContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Widget</title>
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>
    ${formattedHtml}
    <script src="../js/script.js"></script>
</body>
</html>`;

        uploadPromises.push(
          uploadWidgetTemplateFileRequest(
            fullFallbackContent,
            widgetTemplateDraftId,
            'text/html',
            'index.html',
            '/html',
            effectiveSourceId
          )
        );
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

      const successMessage = `Widget template successfully created and published!`;
      showToast(successMessage, 'success');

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
