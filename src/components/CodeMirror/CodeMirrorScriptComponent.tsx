import { ViewUpdate } from "@uiw/react-codemirror";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { jsCodeTheme } from "./CustomThemes/CodeMirrorJsTheme";

const CodeMirrorScriptComponent = ({
  setJsContent,
  jsContent,
  usingInSearchScripts,
  readOnly,
}: {
  setJsContent:
    | React.Dispatch<React.SetStateAction<string>>
    | ((value: string) => void);
  jsContent: string;
  usingInSearchScripts?: boolean;
  readOnly?: boolean;
}) => {
  const onChangeJs = (val: string, viewUpdate: ViewUpdate) => {
    setJsContent(val);
  };

  return (
    <CodeMirror
      value={jsContent}
      readOnly={readOnly}
      extensions={[javascript({ jsx: true })]}
      theme={jsCodeTheme}
      onChange={onChangeJs}
      height={
        usingInSearchScripts ? "calc(100vh - 670px)" : "calc(100vh - 405px)"
      }
    />
  );
};

export default CodeMirrorScriptComponent;
