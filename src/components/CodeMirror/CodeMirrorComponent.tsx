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

const CodeMirrorComponent = ({
  language,
  tiled,
  editorType,
  codeInFile,
  fixedHeight,
  setJsContent,
  setCssContent,
  setHtmlContent,
  visualistation,
  widgetTemplateDraft,
  widgetTemplateFiles,
}: {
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
}) => {
  const onChangeJs = useCallback((val: string, viewUpdate: ViewUpdate) => {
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
        padding: tiled || language === "Visualization" ? "0" : "20px 0 0 0 ",
        height: "100%",
      }}
    >
      {editorType === "text/javascript" && (
        <CodeMirror
          value={codeInFile}
          extensions={[javascript({ jsx: true })]}
          theme={jsCodeTheme}
          onChange={onChangeJs}
          height={
            fixedHeight !== undefined
              ? fixedHeight
              : tiled
                ? "calc(calc(100vh - 335px) / 2)"
                : "calc(100vh - 405px)"
          }
        />
      )}
      {editorType === "text/html" && (
        <CodeMirror
          value={codeInFile}
          theme={htmlCodeTheme}
          onChange={onChangeHtml}
          extensions={[html()]}
          height={
            fixedHeight !== undefined
              ? fixedHeight
              : tiled
                ? "calc(calc(100vh - 335px) / 2)"
                : "calc(100vh - 405px)"
          }
        />
      )}
      {editorType === "text/css" && (
        <CodeMirror
          value={codeInFile}
          theme={cssCodeTheme}
          onChange={onChangeCss}
          extensions={[css()]}
          height={
            fixedHeight !== undefined
              ? fixedHeight
              : tiled
                ? "calc(calc(100vh - 335px) / 2)"
                : "calc(100vh - 405px)"
          }
        />
      )}
      {/* {language === "Visualization" && (
        <Stack
          flexDirection={"row"}
          sx={{
            width: "100%",
            height: "100%",
            overflow: "hidden",
          }}
        >
          <iframe
            height={"100%"}
            width={"100%"}
            src={visualistation}
            onLoad={() => console.log("wait")}
            style={{ border: "none" }}
          ></iframe>
        </Stack>
      )} */}
      {language === "Visualization" && (
        <Stack
          flexDirection={"row"}
          sx={{
            width: "100%",
            height: "100%",
            overflow: "hidden",
          }}
        >
          <iframe
            height={"100%"}
            width={"100%"}
            src={visualistation}
            sandbox="allow-scripts allow-same-origin allow-modals allow-forms allow-popups"
            onLoad={() => console.log("Iframe loaded")}
            style={{ border: "none" }}
          ></iframe>
        </Stack>
      )}
    </Box>
  );
};

export default CodeMirrorComponent;
