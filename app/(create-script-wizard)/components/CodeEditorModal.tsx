import React, { useState, useEffect } from 'react';
import { useEditorMaybe } from '@grapesjs/react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';

// --- ИМПОРТ ФОРМАТТЕРОВ ---
import {
  html as htmlBeautify,
  css as cssBeautify,
  js as jsBeautify
} from 'js-beautify';

interface CodeEditorModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CodeEditorModal({
  open,
  onClose
}: CodeEditorModalProps) {
  const editor = useEditorMaybe();
  const [activeTab, setActiveTab] = useState(0);

  const [htmlContent, setHtmlContent] = useState('');
  const [cssContent, setCssContent] = useState('');
  const [jsContent, setJsContent] = useState('');

  // Усиленные настройки форматирования
  const beautifyOptions = {
    indent_size: 2,
    indent_char: ' ',
    max_preserve_newlines: 1,
    preserve_newlines: true,
    indent_scripts: 'keep',
    end_with_newline: true,
    wrap_line_length: 80, // Ограничиваем длину строки, чтобы атрибуты переносились
    indent_inner_html: true,
    indent_empty_lines: true,

    // --- НОВЫЕ НАСТРОЙКИ ДЛЯ АТРИБУТОВ ---
    // 'force-aligned' - каждый атрибут с новой строки, выровненный по вертикали
    // 'force-expand-multiline' - атрибуты с новой строки, если их много
    wrap_attributes: 'force-aligned',
    wrap_attributes_indent_size: 2,

    // Для CSS (чтобы селекторы и свойства были красивее)
    selector_separator_newline: true,
    newline_between_rules: true,

    unformatted: [], // Форматировать все теги
    extra_liners: [
      'head',
      'body',
      '/html',
      'div',
      'p',
      'form',
      'section',
      'header',
      'footer',
      'nav'
    ]
  };

  useEffect(() => {
    if (open && editor) {
      // 1. HTML
      let rawHtml = editor.getHtml();
      // Передаем настройки
      const formattedHtml = htmlBeautify(rawHtml, beautifyOptions);
      setHtmlContent(formattedHtml);

      // 2. CSS
      const rawCss = editor.getCss() || '';
      // CSS Beautify иногда требует свои специфичные опции, но базовые из объекта выше подходят
      const formattedCss = cssBeautify(rawCss, beautifyOptions);
      setCssContent(formattedCss);

      // 3. JS
      const rawJs = editor.getJs() || '';
      const formattedJs = jsBeautify(rawJs, beautifyOptions);
      setJsContent(formattedJs);
    }
  }, [open, editor]);

  const handleSave = () => {
    if (!editor) return;

    // Сохраняем как есть (GrapesJS сам разберется, или можно минифицировать обратно, если нужно)
    editor.setComponents(htmlContent);
    editor.setStyle(cssContent);
    // JS логика...

    onClose();
  };

  if (!editor) return null;

  const getEditorConfig = () => {
    switch (activeTab) {
      case 0:
        return { type: 'text/html', content: htmlContent };
      case 1:
        return { type: 'text/css', content: cssContent };
      case 2:
        return { type: 'text/javascript', content: jsContent };
      default:
        return { type: 'text/html', content: '' };
    }
  };

  const { type, content } = getEditorConfig();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth='lg'
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: '#1e1e1e',
          color: 'white',
          height: '85vh',
          display: 'flex',
          flexDirection: 'column'
        }
      }}
    >
      <DialogTitle
        sx={{
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          p: 0,
          minHeight: '48px'
        }}
      >
        <Tabs
          value={activeTab}
          onChange={(_, v) => setActiveTab(v)}
          sx={{
            minHeight: '48px',
            '& .MuiTab-root': {
              color: 'rgba(255,255,255,0.6)',
              textTransform: 'none',
              minHeight: '48px',
              fontWeight: 500
            },
            '& .Mui-selected': { color: '#fff' },
            '& .MuiTabs-indicator': { backgroundColor: '#4170FF' }
          }}
        >
          <Tab label='HTML' />
          <Tab label='CSS' />
          <Tab label='JS' />
        </Tabs>
      </DialogTitle>

      <DialogContent
        sx={{ p: 0, flex: 1, overflow: 'hidden', backgroundColor: '#0d1117' }}
      >
        <CodeMirrorComponent
          language={
            activeTab === 2 ? 'javascript' : activeTab === 1 ? 'css' : 'html'
          }
          editorType={type}
          codeInFile={content} // Сюда теперь приходит отформатированный код
          tiled={false}
          fixedHeight='700px'
          setJsContent={setJsContent}
          setCssContent={setCssContent}
          setHtmlContent={setHtmlContent}
          visualistation=''
        />
      </DialogContent>

      <DialogActions
        sx={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          p: 2,
          backgroundColor: '#1e1e1e'
        }}
      >
        <Button
          onClick={onClose}
          sx={{
            color: 'rgba(255,255,255,0.6)',
            textTransform: 'none',
            '&:hover': { color: '#fff' }
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant='contained'
          sx={{
            backgroundColor: '#4170FF',
            textTransform: 'none',
            '&:hover': { backgroundColor: '#3560db' }
          }}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// import React, { useState, useEffect } from 'react';
// import { useEditorMaybe } from '@grapesjs/react'; // <--- ИЗМЕНЕНИЕ 1: Импортируем useEditorMaybe
// import Dialog from '@mui/material/Dialog';
// import DialogTitle from '@mui/material/DialogTitle';
// import DialogContent from '@mui/material/DialogContent';
// import DialogActions from '@mui/material/DialogActions';
// import Button from '@mui/material/Button';
// import Tabs from '@mui/material/Tabs';
// import Tab from '@mui/material/Tab';
// import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';

// interface CodeEditorModalProps {
//   open: boolean;
//   onClose: () => void;
// }

// export default function CodeEditorModal({
//   open,
//   onClose
// }: CodeEditorModalProps) {
//   const editor = useEditorMaybe(); // <--- ИЗМЕНЕНИЕ 2: Используем безопасный хук
//   const [activeTab, setActiveTab] = useState(0);

//   const [htmlContent, setHtmlContent] = useState('');
//   const [cssContent, setCssContent] = useState('');
//   const [jsContent, setJsContent] = useState('');

//   useEffect(() => {
//     // <--- ИЗМЕНЕНИЕ 3: Проверяем наличие editor
//     if (open && editor) {
//       setHtmlContent(editor.getHtml());
//       setCssContent(editor.getCss() || '');
//       setJsContent(editor.getJs() || '');
//     }
//   }, [open, editor]);

//   const handleSave = () => {
//     if (!editor) return;

//     editor.setComponents(htmlContent);
//     editor.setStyle(cssContent);

//     // JS логика (если нужна)

//     onClose();
//   };

//   // Если редактора еще нет, лучше ничего не рендерить или вернуть null
//   if (!editor) return null;

//   const getEditorConfig = () => {
//     switch (activeTab) {
//       case 0:
//         return { type: 'text/html', content: htmlContent };
//       case 1:
//         return { type: 'text/css', content: cssContent };
//       case 2:
//         return { type: 'text/javascript', content: jsContent };
//       default:
//         return { type: 'text/html', content: '' };
//     }
//   };

//   const { type, content } = getEditorConfig();

//   return (
//     <Dialog
//       open={open}
//       onClose={onClose}
//       maxWidth='lg'
//       fullWidth
//       PaperProps={{
//         sx: {
//           backgroundColor: '#1e1e1e',
//           color: 'white',
//           height: '85vh',
//           display: 'flex',
//           flexDirection: 'column'
//         }
//       }}
//     >
//       <DialogTitle
//         sx={{
//           borderBottom: '1px solid rgba(255,255,255,0.1)',
//           p: 0,
//           minHeight: '48px'
//         }}
//       >
//         <Tabs
//           value={activeTab}
//           onChange={(_, v) => setActiveTab(v)}
//           sx={{
//             minHeight: '48px',
//             '& .MuiTab-root': {
//               color: 'rgba(255,255,255,0.6)',
//               textTransform: 'none',
//               minHeight: '48px',
//               fontWeight: 500
//             },
//             '& .Mui-selected': { color: '#fff' },
//             '& .MuiTabs-indicator': { backgroundColor: '#4170FF' }
//           }}
//         >
//           <Tab label='HTML' />
//           <Tab label='CSS' />
//           <Tab label='JS' />
//         </Tabs>
//       </DialogTitle>

//       <DialogContent
//         sx={{ p: 0, flex: 1, overflow: 'hidden', backgroundColor: '#0d1117' }}
//       >
//         <CodeMirrorComponent
//           language={
//             activeTab === 2 ? 'javascript' : activeTab === 1 ? 'css' : 'html'
//           }
//           editorType={type}
//           codeInFile={content}
//           tiled={false}
//           fixedHeight='100%'
//           setJsContent={setJsContent}
//           setCssContent={setCssContent}
//           setHtmlContent={setHtmlContent}
//           visualistation=''
//         />
//       </DialogContent>

//       <DialogActions
//         sx={{
//           borderTop: '1px solid rgba(255,255,255,0.1)',
//           p: 2,
//           backgroundColor: '#1e1e1e'
//         }}
//       >
//         <Button
//           onClick={onClose}
//           sx={{
//             color: 'rgba(255,255,255,0.6)',
//             textTransform: 'none',
//             '&:hover': { color: '#fff' }
//           }}
//         >
//           Cancel
//         </Button>
//         <Button
//           onClick={handleSave}
//           variant='contained'
//           sx={{
//             backgroundColor: '#4170FF',
//             textTransform: 'none',
//             '&:hover': { backgroundColor: '#3560db' }
//           }}
//         >
//           Save Changes
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// }
