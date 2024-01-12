import { ViewUpdate } from '@uiw/react-codemirror';
import { SetStateAction, useCallback } from 'react';

import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { jsCodeTheme } from './CustomThemes/CodeMirrorJsTheme';

const CodeMirrorScriptComponent = ({
  setJsContent,
  jsContent,
  usingInSearchScripts,
  readOnly
}: {
  setJsContent: React.Dispatch<SetStateAction<string>>;
  jsContent: string;
  usingInSearchScripts?: boolean;
  readOnly?: boolean;
}) => {
  const onChangeJs = useCallback((val: string, viewUpdate: ViewUpdate) => {
    setJsContent(val);
  }, []);

  return (
    <CodeMirror
      readOnly
      value={jsContent}
      extensions={[javascript({ jsx: true })]}
      theme={jsCodeTheme}
      onChange={onChangeJs}
      height={
        usingInSearchScripts ? 'calc(100vh - 670px)' : 'calc(100vh - 405px)'
      }
    />
  );
};

export default CodeMirrorScriptComponent;
