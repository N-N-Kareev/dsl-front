import { Stack } from "@mui/material";
import CodeMirrorComponent from "./CodeMirrorComponent";
import { Dispatch, SetStateAction } from "react";

interface CodeMirrorComponentTiledProps {
  fileId: string;
  language: "HTML" | "CSS" | "JavaScript";
  codeInFile: string;
  visualistation: string;
  editorType?: string;
  setHtmlContent?: Dispatch<SetStateAction<string>>;
  setCssContent?: Dispatch<SetStateAction<string>>;
  setJsContent?: Dispatch<SetStateAction<string>>;
}

const CodeMirrorComponentTiled = ({
  fileId,
  language,
  setJsContent,
  setCssContent,
  setHtmlContent,
  visualistation,
  codeInFile,
  editorType,
}: CodeMirrorComponentTiledProps) => {
  const safeSetHtml = setHtmlContent ?? (() => {});
  const safeSetCss = setCssContent ?? (() => {});
  const safeSetJs = setJsContent ?? (() => {});

  return (
    <Stack
      sx={{
        backgroundColor: "#10161C80",
        borderRadius: "6px",
        overflow: "hidden",
      }}
    >
      <CodeMirrorComponent
        fileId={fileId}
        language={language}
        tiled
        setHtmlContent={safeSetHtml}
        setCssContent={safeSetCss}
        setJsContent={safeSetJs}
        visualistation={visualistation}
        codeInFile={codeInFile}
        editorType={editorType}
      />
    </Stack>
  );
};

export default CodeMirrorComponentTiled;
