'use client';

import { options } from '@/public/redactorStyle';
import { Editor } from '@monaco-editor/react';

export const Redactor = ({ openBar }: { openBar: boolean }) => {
  return (
    <Editor
      width={openBar ? 'calc(100vw - 930px' : '990px'}
      height='665px'
      defaultLanguage='javascript'
      theme='vs-dark'
      options={options}
    />
  );
};
