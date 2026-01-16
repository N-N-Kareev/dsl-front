"use client";

import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import React, { SetStateAction, useCallback } from "react";
import { ViewUpdate } from "@codemirror/view";
import { Box, Stack } from "@mui/material";
import { jsCodeTheme } from "./CustomThemes/CodeMirrorJsTheme";
import { htmlCodeTheme } from "./CustomThemes/CodeMirrorHtmlTheme";
import { cssCodeTheme } from "./CustomThemes/CodeMirrorCssTheme";
import { WidgetTemplateDraft } from "@/src/store/counter/widgetTemplateDraftSlice";
import { WidgetTemplateFile } from "@/src/store/counter/widgetTemplateFilesSlice";

type Props = {
  fileId: string;
  language: string;
  tiled: boolean;
  editorType?: string;
  codeInFile?: string;
  fixedHeight?: string;
  setJsContent: React.Dispatch<SetStateAction<string>>;
  setCssContent: React.Dispatch<SetStateAction<string>>;
  setHtmlContent: React.Dispatch<SetStateAction<string>>;
  visualistation: string;
  widgetTemplateDraft?: WidgetTemplateDraft;
  widgetTemplateFiles?: WidgetTemplateFile[];
};

const CodeMirrorComponent = ({
  fileId,
  language,
  tiled,
  editorType,
  codeInFile = "",
  fixedHeight,
  setJsContent,
  setCssContent,
  setHtmlContent,
  visualistation,
}: Props) => {
  const onChangeJs = useCallback(
    (val: string, _: ViewUpdate) => {
      setJsContent(val);
    },
    [setJsContent],
  );

  const onChangeHtml = useCallback(
    (val: string, _: ViewUpdate) => {
      setHtmlContent(val);
    },
    [setHtmlContent],
  );

  const onChangeCss = useCallback(
    (val: string, _: ViewUpdate) => {
      setCssContent(val);
    },
    [setCssContent],
  );

  const height =
    fixedHeight ??
    (tiled ? "calc(calc(100vh - 335px) / 2)" : "calc(100vh - 405px)");

  return (
    <Box
      sx={{
        padding: tiled || language === "Visualization" ? "0" : "20px 0 0 0",
        height: "100%",
      }}
    >
      {editorType === "text/javascript" && (
        <CodeMirror
          key={fileId}
          value={codeInFile}
          extensions={[javascript({ jsx: true })]}
          theme={jsCodeTheme}
          onChange={onChangeJs}
          height={height}
        />
      )}

      {editorType === "text/html" && (
        <CodeMirror
          key={fileId}
          value={codeInFile}
          extensions={[html()]}
          theme={htmlCodeTheme}
          onChange={onChangeHtml}
          height={height}
        />
      )}

      {editorType === "text/css" && (
        <CodeMirror
          key={fileId} // 🔥
          value={codeInFile}
          extensions={[css()]}
          theme={cssCodeTheme}
          onChange={onChangeCss}
          height={height}
        />
      )}

      {editorType === "Visualization" && (
        <Stack
          flexDirection="row"
          sx={{
            width: "100%",
            height: "100%",
            overflow: "hidden",
          }}
        >
          <iframe
            height="100%"
            width="100%"
            src={visualistation}
            style={{ border: "none" }}
          />
        </Stack>
      )}
    </Box>
  );
};

export default CodeMirrorComponent;
