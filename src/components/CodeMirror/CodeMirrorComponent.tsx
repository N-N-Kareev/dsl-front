'use client';

import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import React, { SetStateAction, useCallback, useState } from 'react';

import { ViewUpdate } from '@codemirror/view';

import { Box, Stack } from '@mui/material';
import { jsCodeTheme } from './CustomThemes/CodeMirrorJsTheme';
import { htmlCodeTheme } from './CustomThemes/CodeMirrorHtmlTheme';
import { cssCodeTheme } from './CustomThemes/CodeMirrorCssTheme';

// const testJsCode: string = `const stripe = require('stripe')('sk_test_BQokikJ0vBi2HI4d');

// await stripe.paymentInterest.create({
//     currency: 'usd',
//     amount: 2000,
// });`;

// const testCssCode: string = ``;

// const testHtmlCode: string = ``;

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
  //   const [jsValue, setJsValue] = useState<string>(testJsCode);
  //   const [cssValue, setCssValue] = useState<string>(testCssCode);
  //   const [htmlValue, setHtmlValue] = useState<string>(testHtmlCode);

  const onChangeJs = useCallback((val: string, viewUpdate: ViewUpdate) => {
    // console.log('val:', val);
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
          //посчитать нереально, ставить на глаз
          //imposible to calc in fact, use eye method to get corrent view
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
          //посчитать нереально, ставить на глаз
          //imposible to calc in fact, use eye method to get corrent view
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
          //посчитать нереально, ставить на глаз
          //imposible to calc in fact, use eye method to get corrent view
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
            alignItems: 'center',
            justifyContent: 'center',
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
