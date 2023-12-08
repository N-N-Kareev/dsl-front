'use client';

import { Editor } from '@monaco-editor/react';

import '../../../app/globals.css';
import { Box } from '@mui/material';
import { options } from '@/public/redactorStyle';

export const CodeEditor = ({
  defaultValue,
  fullPage,
  openBar
}: {
  defaultValue: string;
  fullPage: boolean;
  openBar: boolean;
}) => {
  return (
    <Box
      sx={{
        width: openBar
          ? fullPage
            ? 'calc(100vw - 350px)'
            : '852px'
          : fullPage
            ? '100%'
            : '852px',
        height: '200px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '6px',
        backgroundColor: '#10161C'
      }}
    >
      <Editor
        height='176px'
        defaultValue={defaultValue}
        defaultLanguage='javascript'
        theme='vs-dark'
        options={options}
      />
    </Box>
  );
};
