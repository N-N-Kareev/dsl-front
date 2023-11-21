'use client';

import { options, themeRedactor } from '@/public/redactorStyle';
import { Editor, useMonaco } from '@monaco-editor/react';
import { useEffect, useState } from 'react';

export const RedactorWidgets = ({
  language,
  setContent,
}: {
  language: string;
  setContent: React.Dispatch<React.SetStateAction<string>>;
}): JSX.Element => {
  // const monaco = useMonaco();

  // useEffect(() => {
  // 	if (monaco) {
  // 		monaco.editor.defineTheme("myCustomTheme", themeRedactor);

  // 		monaco.editor.setTheme("myCustomTheme");
  // 	}
  // }, [monaco]);

  const handleEditorChange = (value: string | undefined, _: any) => {
    if (value !== undefined) {
      setContent(value);
    }
  };

  return (
    <Editor
      width="100%"
      height="96%"
      defaultLanguage={language}
      theme="vs-dark"
      onChange={handleEditorChange}
      options={options}
    />
  );
};
