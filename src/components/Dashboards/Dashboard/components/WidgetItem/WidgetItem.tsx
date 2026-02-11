"use client";

import React, { useState, useEffect, useMemo, useCallback, memo } from "react";
import { useSearchParams } from "next/navigation";
import { SyncLoader } from "react-spinners";

import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import { getPublishedWidgetTemplateFilesRequest } from "@/src/requests/getWidgetTemplateFilesRequest";
import { getCodeFromWidgetTemplateFile } from "@/src/requests/getCodeFromWidgetTemplateFile";
import { fetchApiKey } from "@/src/requests/getApiKey";

interface WidgetItemProps {
  widget: DashboardWidget;
  onWidgetLoad: (widgetId: string) => void;
  isColliding?: boolean;
}

interface WidgetFile {
  id: string;
  name: string;
  contentType: string;
}

const extractFileVersion = (htmlRootUrl: string): string | null => {
  try {
    const match = htmlRootUrl.match(/\/versions\/([^/]+)\//);
    return match ? match[1] : null;
  } catch (e) {
    console.error("Failed to extract fileVersion:", e);
    return null;
  }
};

const generatePreviewUrl = (
  html: string,
  css: string,
  js: string,
  widgetId: string,
  sessionId: string,
  widgetTemplateId: string,
  apiKey: string | null,
) => {
  if (!html) return "";

  const navigationScript = `
    <script>
      window.widgetId = "${widgetId}";
      window.sessionId = "${sessionId}";
      window.widgetTemplateId = "${widgetTemplateId}";
      window.addEventListener('message', function(event) {
        if (event.data?.type === 'INJECT_WZ_JS' && event.data?.wzJsUrl) {
          if (document.querySelector('script[src*="wz.js"]')) return;
          const script = document.createElement('script');
          script.src = event.data.wzJsUrl;
          script.async = true;
          document.head.appendChild(script);
        }
      });
      document.addEventListener('click', function(e) {
        const link = e.target.closest('a');
        if (link) {
          const target = link.getAttribute('data-href') || link.getAttribute('href');
          if (target && (target.endsWith('.html') || (!target.startsWith('http') && !target.startsWith('#')))) {
            e.preventDefault();
            e.stopPropagation();
            window.parent.postMessage({ type: 'NAVIGATE_TO_FILE', target: target, widgetId: "${widgetId}" }, '*');
          }
        }
      }, true);
    </script>
  `;

  const wzJs = `<script src="https://app.wizquant.com/lowcode/dashboard-service/api/v1/static/wz.js?widgetTemplateId=${widgetTemplateId}&widgetId=${widgetId}&sessionId=${sessionId}&apiKey=${apiKey}"></script>`;

  const source = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <style>
        html, body { 
          margin: 0; 
          padding: 0; 
          width: 100%; 
          height: 100%; 
          overflow: hidden;
          font-family: sans-serif; 
          box-sizing: border-box;
        }
        *, *::before, *::after {
          box-sizing: inherit;
        }
        ${css}
      </style>
      ${wzJs}
    </head>
    <body>
      ${html}
      ${navigationScript}
      <script>
        try {
          if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function () { ${js} });
          } else { (function () { ${js} })(); }
        } catch (e) { console.error('JS execution error:', e); }
      </script>
    </body>
    </html>
  `;

  const blob = new Blob([source], { type: "text/html" });
  return URL.createObjectURL(blob);
};

const WidgetItemComponent: React.FC<WidgetItemProps> = ({
  widget,
  onWidgetLoad,
  isColliding,
}) => {
  const searchParams = useSearchParams();
  const viewMode = searchParams.get("viewMode") === "true";

  const dispatch = useAppDispatch();
  const sessionId = useAppSelector(
    (state) => state.dashboard.dashboard?.sessionId ?? "",
  );

  const [isLoading, setIsLoading] = useState(true);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [widgetFiles, setWidgetFiles] = useState<WidgetFile[]>([]);
  const [htmlMap, setHtmlMap] = useState<Record<string, string>>({});
  const [cssMap, setCssMap] = useState<Record<string, string>>({});
  const [jsMap, setJsMap] = useState<Record<string, string>>({});
  const [activeHtmlId, setActiveHtmlId] = useState<string | null>(null);
  const [activeCssId, setActiveCssId] = useState<string | null>(null);
  const [activeJsId, setActiveJsId] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    const loadApiKey = async () => {
      try {
        const key = await fetchApiKey();
        if (!isCancelled) {
          setApiKey(key);
        }
      } catch (e) {
        if (!isCancelled) {
          console.error("Failed to fetch API key", e);
        }
      }
    };

    loadApiKey();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    let isCancelled = false;

    const loadWidgetFiles = async () => {
      if (!widget.widgetTemplateId || !widget.htmlRootUrl) return;

      const fileVersion =
        (widget as any).fileVersion || extractFileVersion(widget.htmlRootUrl);
      if (!fileVersion) return;

      try {
        const files = await getPublishedWidgetTemplateFilesRequest(
          widget.widgetTemplateId,
          fileVersion,
        );

        if (!isCancelled && files?.content) {
          setWidgetFiles(files.content);
        }
      } catch (e) {
        if (!isCancelled) {
          console.error("Failed to load widget files", e);
        }
      }
    };

    loadWidgetFiles();

    return () => {
      isCancelled = true;
    };
  }, [widget.widgetTemplateId, widget.htmlRootUrl]);

  useEffect(() => {
    if (!widgetFiles.length) return;

    if (!activeHtmlId) {
      const htmlFile = widgetFiles.find((f) => f.contentType === "text/html");
      if (htmlFile) setActiveHtmlId(htmlFile.id);
    }

    if (!activeCssId) {
      const cssFile = widgetFiles.find((f) => f.contentType === "text/css");
      if (cssFile) setActiveCssId(cssFile.id);
    }

    if (!activeJsId) {
      const jsFile = widgetFiles.find(
        (f) => f.contentType === "text/javascript",
      );
      if (jsFile) setActiveJsId(jsFile.id);
    }
  }, [widgetFiles, activeHtmlId, activeCssId, activeJsId]);

  useEffect(() => {
    if (!widgetFiles.length) return;

    let isCancelled = false;

    const htmlFiles = widgetFiles.filter((f) => f.contentType === "text/html");
    const cssFiles = widgetFiles.filter((f) => f.contentType === "text/css");
    const jsFiles = widgetFiles.filter(
      (f) => f.contentType === "text/javascript",
    );

    const loadFiles = async () => {
      try {
        const loadGroup = async (files: WidgetFile[]) => {
          const results = await Promise.all(
            files.map(async (file) => {
              const code = await getCodeFromWidgetTemplateFile(file.id);
              return { id: file.id, code: code as string };
            }),
          );
          return results;
        };

        const [htmlResults, cssResults, jsResults] = await Promise.all([
          loadGroup(htmlFiles),
          loadGroup(cssFiles),
          loadGroup(jsFiles),
        ]);

        if (isCancelled) return;

        if (htmlResults.length) {
          setHtmlMap((prev) => ({
            ...prev,
            ...Object.fromEntries(htmlResults.map((r) => [r.id, r.code])),
          }));
        }

        if (cssResults.length) {
          setCssMap((prev) => ({
            ...prev,
            ...Object.fromEntries(cssResults.map((r) => [r.id, r.code])),
          }));
        }

        if (jsResults.length) {
          setJsMap((prev) => ({
            ...prev,
            ...Object.fromEntries(jsResults.map((r) => [r.id, r.code])),
          }));
        }
      } catch (e) {
        if (!isCancelled) {
          console.error("Failed to load widget files content", e);
        }
      }
    };

    loadFiles();

    return () => {
      isCancelled = true;
    };
  }, [widgetFiles]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        event.data?.type === "NAVIGATE_TO_FILE" &&
        event.data?.widgetId === widget.id &&
        widgetFiles.length
      ) {
        const target = event.data.target as string;
        let foundFile =
          widgetFiles.find((f) => f.id === target || f.name === target) || null;

        if (
          !foundFile &&
          typeof target === "string" &&
          !target.endsWith(".html")
        ) {
          foundFile =
            widgetFiles.find(
              (f) => f.name === `${target}.html` || f.name === target,
            ) || null;
        }

        if (foundFile && foundFile.contentType === "text/html") {
          setActiveHtmlId(foundFile.id);
          const baseName = foundFile.name.split(".")[0];

          const cssFile = widgetFiles.find(
            (f) => f.name === `${baseName}.css` && f.contentType === "text/css",
          );
          const jsFile = widgetFiles.find(
            (f) =>
              f.name === `${baseName}.js` &&
              f.contentType === "text/javascript",
          );

          if (cssFile) setActiveCssId(cssFile.id);
          if (jsFile) setActiveJsId(jsFile.id);
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [widget.id, widgetFiles]);

  const htmlCombined = useMemo(
    () => (activeHtmlId ? htmlMap[activeHtmlId] || "" : ""),
    [htmlMap, activeHtmlId],
  );
  const cssCombined = useMemo(
    () => (activeCssId ? cssMap[activeCssId] || "" : ""),
    [cssMap, activeCssId],
  );
  const jsCombined = useMemo(
    () => (activeJsId ? jsMap[activeJsId] || "" : ""),
    [jsMap, activeJsId],
  );

  useEffect(() => {
    if (!htmlCombined || !apiKey) return;

    let url: string | null = null;

    try {
      url = generatePreviewUrl(
        htmlCombined,
        cssCombined,
        jsCombined,
        widget.id,
        sessionId,
        widget.widgetTemplateId,
        apiKey,
      );

      if (!url) return;

      setPreviewUrl(url);
      setIsLoading(false);
      onWidgetLoad(widget.id);
    } catch (e) {
      console.error("Failed to generate widget preview URL", e);
    }

    return () => {
      if (url) {
        URL.revokeObjectURL(url);
      }
    };
  }, [
    htmlCombined,
    cssCombined,
    jsCombined,
    widget.id,
    widget.widgetTemplateId,
    sessionId,
    apiKey,
    onWidgetLoad,
  ]);

  const handleWidgetClick = useCallback(
    (widget: DashboardWidget) => () => {
      dispatch(appActions.setToolbarIsOpen(false));
      dispatch(
        appActions.openToolbarSettings({
          widgetTemplateId: widget.widgetTemplateId,
          widgetId: widget.sourceId as string,
        }),
      );
    },
    [dispatch],
  );

  const handleContextMenu = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      e.preventDefault();
      dispatch(dashboardActions.setMenuTargetEl(widget));
      dispatch(
        dashboardActions.setContextMenuCoords({
          x: e.clientX,
          y: e.clientY,
        }),
      );
    },
    [dispatch, widget],
  );

  return (
    <div
      onContextMenu={handleContextMenu}
      onDoubleClick={handleWidgetClick(widget)}
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        pointerEvents: "all",
        overflow: "hidden",
        background: "transparent",
        WebkitBackdropFilter: !viewMode ? "blur(6px)" : "none",
        borderRadius: 8,
        transition: "all 0.2s ease",
        border: isColliding
          ? "1.5px solid rgba(255,80,80,0.55)"
          : "1px solid rgba(255,255,255,0.06)",
        boxShadow: isColliding
          ? "0 0 0 1px rgba(255,80,80,0.35),0 0 18px rgba(255,80,80,0.45),inset 0 0 8px rgba(255,80,80,0.25)"
          : !viewMode
            ? "0 0px 10px rgba(216,216,216,0.18)"
            : "none",
        backdropFilter: isColliding
          ? "blur(6px)"
          : !viewMode
            ? "blur(6px)"
            : "none",
      }}
    >
      {isLoading && (
        <SyncLoader
          color="white"
          size={5}
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            zIndex: 10,
          }}
        />
      )}

      {previewUrl && (
        <iframe
          key={previewUrl}
          src={previewUrl}
          width="100%"
          style={{
            opacity: isLoading ? 0 : 1,
            width: "100%",
            height: "100%",
            border: "none",
            borderRadius: 8,
            pointerEvents: viewMode ? "auto" : "none",
            transition: "opacity 0.3s ease-in-out",
          }}
        />
      )}
    </div>
  );
};

const WidgetItem = memo(WidgetItemComponent);

export default WidgetItem;
