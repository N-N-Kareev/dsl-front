import { ViewUpdate } from '@uiw/react-codemirror';
import { SetStateAction, useCallback } from 'react';

import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { jsCodeTheme } from './CustomThemes/CodeMirrorJsTheme';

const CodeMirrorScriptComponent = ({
  setJsContent,
  jsContent,
  usingInSearchScripts,
}: {
  setJsContent: React.Dispatch<SetStateAction<string>>;
  jsContent: string;
  usingInSearchScripts?: boolean;
}) => {
  const onChangeJs = useCallback((val: string, viewUpdate: ViewUpdate) => {
    // console.log('val:', val);
    setJsContent(val);
  }, []);

  return (
    <CodeMirror
      value={jsContent}
      extensions={[javascript({ jsx: true })]}
      theme={jsCodeTheme}
      onChange={onChangeJs}
      //посчитать нереально, ставить на глаз
      //imposible to calc in fact, use eye method to get corrent view
      height={
        usingInSearchScripts ? 'calc(100vh - 670px)' : 'calc(100vh - 405px)'
      }
    />
  );
};

export default CodeMirrorScriptComponent;
