'use client';

import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { useCallback, useState } from 'react';
import { createTheme } from '@uiw/codemirror-themes';
import { tags as t } from '@lezer/highlight';

import { ViewUpdate } from '@codemirror/view';

//в этом ебучем казино (ветке) в packages.json имеется, теста ради,
//@uiw/codemirror-theme-okaidia
//не забудьте убить

import { okaidia } from '@uiw/codemirror-theme-okaidia';

const testJsCode: string = `const stripe = require('stripe')('sk_test_BQokikJ0vBi2HI4d');

await stripe.paymentInterest.create({
    currency: 'usd',
});`;

const myTheme = createTheme({
  theme: 'dark',
  settings: {
    background: '#10161C',
    backgroundImage: '',
    foreground: '#75baff',
    caret: '#5d00ff',
    selection: '#036dd626',
    selectionMatch: '#036dd626',
    lineHighlight: '#8a91991a',
    gutterBackground: '#10161C',
    gutterForeground: '#FFFFFF26',
  },
  styles: [
    { tag: t.comment, color: '#787b8099' },
    { tag: t.variableName, color: '#FFF' },
    { tag: [t.string, t.special(t.brace)], color: '#FF6A3E' },
    { tag: t.number, color: 'red' },
    { tag: t.bool, color: 'red' },
    { tag: t.null, color: 'red' },
    { tag: t.keyword, color: '#4170FF' },
    { tag: t.operator, color: '#FFF' },
    { tag: t.className, color: 'red' },
    { tag: t.definition(t.typeName), color: 'red' },
    { tag: t.typeName, color: 'red' },
    { tag: t.angleBracket, color: 'red' },
    { tag: t.tagName, color: 'red' },
    { tag: t.attributeName, color: 'red' },
    { tag: t.propertyName, color: '#FFF' },
    // { tag: t.labelName, color: 'red' },
    // { tag: t.macroName, color: 'red' },
    // { tag: t.operatorKeyword, color: 'red' },
  ],
});
const extensions = [javascript({ jsx: true })];

const CodeMirrorTest = () => {
  const [value, setValue] = useState<string>(testJsCode);
  const onChange = useCallback((val: string, viewUpdate: ViewUpdate) => {
    console.log('val:', val);
    setValue(val);
  }, []);

  return (
    <CodeMirror
      value={value}
      height="200px"
      extensions={[javascript({ jsx: true })]}
      theme={myTheme}
      onChange={onChange}
    />
  );
};

export default CodeMirrorTest;
