'use client';

import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import React, { SetStateAction, useCallback } from 'react';

import { ViewUpdate } from '@codemirror/view';

import { Box, Stack } from '@mui/material';
import { jsCodeTheme } from './CustomThemes/CodeMirrorJsTheme';
import { htmlCodeTheme } from './CustomThemes/CodeMirrorHtmlTheme';
import { cssCodeTheme } from './CustomThemes/CodeMirrorCssTheme';

const CodeMirrorComponent = ({
  language,
  tiled,
  fixedHeight,
  setJsContent,
  setCssContent,
  setHtmlContent,
  jsContent,
  cssContent,
  htmlContent,
}: {
  language: string;
  tiled: boolean;
  fixedHeight?: string;
  setJsContent: React.Dispatch<SetStateAction<string>>;
  setCssContent: React.Dispatch<SetStateAction<string>>;
  setHtmlContent: React.Dispatch<SetStateAction<string>>;
  jsContent: string;
  cssContent: string;
  htmlContent: string;
}) => {
  const onChangeJs = useCallback((val: string, viewUpdate: ViewUpdate) => {
    setJsContent(val);
  }, []);

  const onChangeHtml = useCallback((val: string, viewUpdate: ViewUpdate) => {
    setHtmlContent(val);
  }, []);

  const onChangeCss = useCallback((val: string, viewUpdate: ViewUpdate) => {
    setCssContent(val);
  }, []);

  return (
    <Box
      sx={{
        padding: tiled || language === 'Visualization' ? '0' : '20px 0 0 0 ',
        height: '100%',
      }}
    >
      {language === 'JavaScript' && (
        <CodeMirror
          value={jsContent}
          extensions={[javascript({ jsx: true })]}
          theme={jsCodeTheme}
          onChange={onChangeJs}
          height={
            fixedHeight !== undefined
              ? fixedHeight
              : tiled
                ? 'calc(100vh - 660px)'
                : 'calc(100vh - 405px)'
          }
        />
      )}
      {language === 'HTML' && (
        <CodeMirror
          value={htmlContent}
          theme={htmlCodeTheme}
          onChange={onChangeHtml}
          extensions={[]}
          height={
            fixedHeight !== undefined
              ? fixedHeight
              : tiled
                ? 'calc(100vh - 660px)'
                : 'calc(100vh - 405px)'
          }
        />
      )}
      {language === 'CSS' && (
        <CodeMirror
          value={cssContent}
          theme={cssCodeTheme}
          onChange={onChangeCss}
          extensions={[]}
          height={
            fixedHeight !== undefined
              ? fixedHeight
              : tiled
                ? 'calc(100vh - 660px)'
                : 'calc(100vh - 405px)'
          }
        />
      )}
      {language === 'Visualization' && (
        <Stack
          flexDirection={'row'}
          sx={{
            width: '100%',
            height: '100%',
            overflow: 'hidden',
          }}
        >
          <Box
            dangerouslySetInnerHTML={{
              __html: `<script>${jsContent}</script><style>${cssContent}</style>${htmlContent}`,
            }}
          />
        </Stack>
      )}
    </Box>
  );
};

export default CodeMirrorComponent;
