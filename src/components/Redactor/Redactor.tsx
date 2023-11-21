'use client';
// import * as monaco from 'monaco-editor';
import { options, themeRedactor } from '@/public/redactorStyle';
import Editor, { useMonaco } from '@monaco-editor/react';
import { useEffect } from 'react';

export const Redactor = ({ openBar }: { openBar: boolean }) => {
  // useEffect(() => {
  //   if (monaco) {
  //     monaco.editor.defineTheme('myCustomTheme', themeRedactor);
  //     monaco.editor.setTheme('myCustomTheme');
  //   }
  // }, [monaco]);

  // useEffect(() => {
  //   if (editorRef) {
  //     editorRef.editor.defineTheme('myCustomTheme', themeRedactor);
  //     editorRef.editor.setTheme('myCustomTheme');
  //   }
  // }, [editorRef]);

  return (
    <Editor
      width={openBar ? 'calc(100vw - 930px)' : '990px'}
      height="660px"
      defaultLanguage="javascript"
      options={options}
      theme="vs-dark"
    />
  );
};
