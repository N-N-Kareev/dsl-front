'use client';

import { options, themeRedactor } from '@/public/redactorStyle';
import { Editor, useMonaco } from '@monaco-editor/react';
import { useEffect, useState } from 'react';
import '../../../app/globals.css';

export const RedactorWidgets = ({
  tile,
  value,
  openBar,
  language,
  setContent,
}: {
  tile: boolean;
  value: string;
  openBar: boolean;
  language: string;
  setContent: null | React.Dispatch<React.SetStateAction<string>>;
}): JSX.Element => {
  // const monaco = useMonaco();

  // useEffect(() => {
  // 	if (monaco) {
  // 		monaco.editor.defineTheme("myCustomTheme", themeRedactor);

  // 		monaco.editor.setTheme("myCustomTheme");
  // 	}
  // }, [monaco]);

  const handleEditorChange = (value: string | undefined, _: any) => {
    if (value !== undefined && setContent) {
      setContent(value);
    }
  };

  return (
    <Editor
      className="monaco-editor"
      width={tile ? '100%' : openBar ? 'calc(100vw - 930px)' : '990px'}
      height={tile ? '96%' : '660px'}
      defaultLanguage={language}
      theme="vs-dark"
      onChange={handleEditorChange}
      options={options}
      defaultValue={value}
    />
  );
};
