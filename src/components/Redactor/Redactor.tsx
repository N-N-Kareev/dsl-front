'use client';

import { options, themeRedactor } from '@/public/redactorStyle';
import { Editor, useMonaco } from '@monaco-editor/react';
import { useEffect } from 'react';

export const Redactor = ({ openBar }: { openBar: boolean }) => {
  // const monaco = useMonaco();

  // useEffect(() => {
  // 	if (monaco) {
  // 		monaco.editor.defineTheme("myCustomTheme", themeRedactor);

  // 		monaco.editor.setTheme("myCustomTheme");
  // 	}
  // }, [monaco]);

  return (
    <Editor
      width={openBar ? 'calc(100vw - 930px' : '990px'}
      height="665px"
      defaultLanguage="javascript"
      theme="vs-dark"
      options={options}
    />
  );
};
