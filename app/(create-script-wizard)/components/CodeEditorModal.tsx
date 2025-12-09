import React, { useState, useEffect } from 'react';
import { useEditorMaybe } from '@grapesjs/react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import {
  html as htmlBeautify,
  css as cssBeautify,
  js as jsBeautify
} from 'js-beautify';

import CodeMirrorComponent from '@/src/components/CodeMirror/CodeMirrorComponent';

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

  const beautifyOptions = {
    indent_size: 2,
    indent_char: ' ',
    max_preserve_newlines: 1,
    preserve_newlines: true,
    indent_scripts: 'keep',
    end_with_newline: true,
    wrap_line_length: 80,
    indent_inner_html: true,
    indent_empty_lines: true,
    wrap_attributes: 'force-aligned',
    wrap_attributes_indent_size: 2,
    selector_separator_newline: true,
    newline_between_rules: true,

    unformatted: [],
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
      // 1. HTML (Оставляем ваши агрессивные настройки для атрибутов)
      let rawHtml = editor.getHtml();
      const formattedHtml = htmlBeautify(rawHtml, beautifyOptions);
      setHtmlContent(formattedHtml);

      // 2. CSS (Используем БЕЗОПАСНЫЕ настройки)
      const rawCss = editor.getCss() || '';

      const cssOptions = {
        indent_size: 2,
        indent_char: ' ',
        // ВАЖНО: preserve_newlines помогает не ломать структуру, если она уже есть
        preserve_newlines: true,
        selector_separator_newline: true,
        end_with_newline: true,
        newline_between_rules: true
        // space_around_combinator: true // (Опционально) добавляет пробелы вокруг >, +, ~
      };

      const formattedCss = cssBeautify(rawCss, cssOptions);
      setCssContent(formattedCss);

      // 3. JS
      const rawJs = editor.getJs() || '';
      const formattedJs = jsBeautify(rawJs, beautifyOptions);
      setJsContent(formattedJs);
    }
  }, [open, editor]);

  const handleSave = () => {
    if (!editor) return;

    editor.setComponents(htmlContent);
    editor.setStyle(cssContent);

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
