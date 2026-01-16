import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import { getPublishedWidgetTemplateFilesRequest } from "@/src/requests/getWidgetTemplateFilesRequest";
import { getCodeFromWidgetTemplateFile } from "@/src/requests/getCodeFromWidgetTemplateFile";
import { useSearchParams } from "next/navigation";
import React, { useState, useEffect, useMemo } from "react";
import { SyncLoader } from "react-spinners";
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

// Извлекаем fileVersion из htmlRootUrl
const extractFileVersion = (htmlRootUrl: string): string | null => {
  try {
    const match = htmlRootUrl.match(/\/versions\/([^/]+)\//);
    return match ? match[1] : null;
  } catch (e) {
    console.error("Failed to extract fileVersion:", e);
    return null;
  }
};

// Генерация blob URL с навигацией и wz.js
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

  // КРИТИЧНО: Скрипт для навигации и внедрения wz.js
  const navigationScript = `
    <script>
      window.widgetId = "${widgetId}";
      window.sessionId = "${sessionId}";
      window.widgetTemplateId = "${widgetTemplateId}";

      // Слушаем команды от родительского окна (для внедрения wz.js)
      window.addEventListener('message', function(event) {
        if (event.data?.type === 'INJECT_WZ_JS' && event.data?.wzJsUrl) {
          if (document.querySelector('script[src*="wz.js"]')) {
            console.log('✅ wz.js already loaded');
            return;
          }

          const script = document.createElement('script');
          script.src = event.data.wzJsUrl;
          script.async = true;
          script.onload = () => console.log('✅ wz.js loaded successfully');
          script.onerror = () => console.error('❌ Failed to load wz.js');
          document.head.appendChild(script);
        }
      });

      // Перехватываем клики по ссылкам для навигации между страницами
      document.addEventListener('click', function(e) {
        const link = e.target.closest('a');
        if (link) {
          const target = link.getAttribute('data-href') || link.getAttribute('href');
          
          if (target && (target.endsWith('.html') || (!target.startsWith('http') && !target.startsWith('#')))) {
            e.preventDefault();
            e.stopPropagation();
            
            window.parent.postMessage({ 
              type: 'NAVIGATE_TO_FILE', 
              target: target,
              widgetId: "${widgetId}"
            }, '*');
            
            console.log('📤 Navigation request sent:', target);
          }
        }
      }, true);
      
      console.log('✅ Widget navigation script loaded');
    </script>
  `;

  const wzJs = `
    <script src="https://app.wizquant.com/lowcode/dashboard-service/api/v1/static/wz.js?widgetTemplateId=${widgetTemplateId}&widgetId=${widgetId}&sessionId=${sessionId}&apiKey=${apiKey}"></script>
  `;

  const source = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <style>
        body { margin: 0; padding: 20px; font-family: sans-serif; }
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
            document.addEventListener('DOMContentLoaded', function () {
              ${js}
            });
          } else {
            (function () { ${js} })();
          }
        } catch (e) {
          console.error('JS execution error:', e);
        }
      </script>
    </body>
    </html>
  `;

  const blob = new Blob([source], { type: "text/html" });
  return URL.createObjectURL(blob);
};

const WidgetItem: React.FC<WidgetItemProps> = ({
  widget,
  onWidgetLoad,
  isColliding,
}) => {
  const searchParams = useSearchParams();
  const viewMode = searchParams.get("viewMode") === "true";
  const dispatch = useAppDispatch();
  const { dashboard } = useAppSelector((state) => state.dashboard);

  const [isLoading, setIsLoading] = useState(true);
  const [previewUrl, setPreviewUrl] = useState("");

  const [htmlMap, setHtmlMap] = useState<Record<string, string>>({});
  const [cssMap, setCssMap] = useState<Record<string, string>>({});
  const [jsMap, setJsMap] = useState<Record<string, string>>({});

  const [activeHtmlId, setActiveHtmlId] = useState<string | null>(null);
  const [activeCssId, setActiveCssId] = useState<string | null>(null);
  const [activeJsId, setActiveJsId] = useState<string | null>(null);

  const [widgetFiles, setWidgetFiles] = useState<WidgetFile[]>([]);

  // Загружаем список файлов виджета
  useEffect(() => {
    const loadWidgetFiles = async () => {
      if (!widget.widgetTemplateId || !widget.htmlRootUrl) return;

      console.log(`🔍 [Widget ${widget.id}] Loading files...`);

      const fileVersion =
        (widget as any).fileVersion || extractFileVersion(widget.htmlRootUrl);

      if (!fileVersion) {
        console.error("❌ Could not extract fileVersion from htmlRootUrl");
        return;
      }

      const files = await getPublishedWidgetTemplateFilesRequest(
        widget.widgetTemplateId,
        fileVersion,
      );

      if (files?.content) {
        console.log(
          `✅ [Widget ${widget.id}] Files loaded (${files.content.length} files)`,
        );
        setWidgetFiles(files.content);
      }
    };

    loadWidgetFiles();
  }, [widget.widgetTemplateId, widget.htmlRootUrl, widget.id]);

  // Загружаем контент файлов
  useEffect(() => {
    if (!widgetFiles?.length) return;

    widgetFiles.forEach((file) => {
      const setter =
        file.contentType === "text/html"
          ? setHtmlMap
          : file.contentType === "text/css"
            ? setCssMap
            : file.contentType === "text/javascript"
              ? setJsMap
              : null;

      if (setter) {
        getCodeFromWidgetTemplateFile(file.id, (code) => {
          setter((prev) => ({
            ...prev,
            [file.id]: code as string,
          }));
        });
      }

      // Устанавливаем активные файлы по умолчанию
      if (file.contentType === "text/html" && !activeHtmlId) {
        if (file.name === "index.html") {
          setActiveHtmlId(file.id);
        } else if (!activeHtmlId) {
          setActiveHtmlId(file.id);
        }
      }
      if (file.contentType === "text/css" && !activeCssId)
        setActiveCssId(file.id);
      if (file.contentType === "text/javascript" && !activeJsId)
        setActiveJsId(file.id);
    });
  }, [widgetFiles]);

  // Обработчик навигации между страницами
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (
        event.data?.type === "NAVIGATE_TO_FILE" &&
        event.data?.widgetId === widget.id &&
        widgetFiles
      ) {
        const target = event.data.target;
        console.log(
          `📥 [Widget ${widget.id}] Navigation message received:`,
          target,
        );

        let foundFile = widgetFiles.find(
          (f) => f.id === target || f.name === target,
        );

        if (
          !foundFile &&
          typeof target === "string" &&
          !target.endsWith(".html")
        ) {
          foundFile = widgetFiles.find(
            (f) => f.name === `${target}.html` || f.name === target,
          );
        }

        if (foundFile && foundFile.contentType === "text/html") {
          console.log(
            `✅ [Widget ${widget.id}] Navigating to:`,
            foundFile.name,
          );

          setActiveHtmlId(foundFile.id);

          const baseName =
            foundFile.name.substring(0, foundFile.name.lastIndexOf(".")) ||
            foundFile.name;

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
        } else {
          console.warn(
            `⚠️ [Widget ${widget.id}] Navigation failed: File not found for target:`,
            target,
          );
        }
      }
    };

    window.addEventListener("message", handleMessage);
    console.log(`👂 [Widget ${widget.id}] Message listener attached`);

    return () => {
      window.removeEventListener("message", handleMessage);
      console.log(`🔇 [Widget ${widget.id}] Message listener removed`);
    };
  }, [widgetFiles, widget.id]);

  // Комбинируем контент для превью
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

  const [apiKey, setApiKey] = useState<string | null>(null);

  useEffect(() => {
    const fetchApiKeyAsync = async () => {
      const fetchedApiKey = await fetchApiKey();
      setApiKey(fetchedApiKey);
    };

    fetchApiKeyAsync();
  }, []);

  // Генерируем preview URL
  useEffect(() => {
    if (!htmlCombined) {
      setPreviewUrl("");
      return;
    }

    const url = generatePreviewUrl(
      htmlCombined,
      cssCombined,
      jsCombined,
      widget.id,
      dashboard?.sessionId || "",
      widget.widgetTemplateId,
      apiKey,
    );

    console.log(`🔗 [Widget ${widget.id}] Generated blob URL`);
    setPreviewUrl(url);
    setIsLoading(false);
    onWidgetLoad(widget.id);

    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [
    htmlCombined,
    cssCombined,
    jsCombined,
    widget.id,
    dashboard?.sessionId,
    widget.widgetTemplateId,
  ]);

  const onWidgetClick = (widget: DashboardWidget) => async () => {
    dispatch(appActions.setToolbarIsOpen(false));
    dispatch(
      appActions.openToolbarSettings({
        widgetTemplateId: widget.widgetTemplateId,
        widgetId: widget.sourceId as string,
      }),
    );
  };

  return (
    <div
      onContextMenu={(e) => {
        e.preventDefault();
        dispatch(dashboardActions.setMenuTargetEl(widget));
        dispatch(
          dashboardActions.setContextMenuCoords({
            x: e.clientX,
            y: e.clientY,
          }),
        );
      }}
      onDoubleClick={onWidgetClick(widget)}
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        pointerEvents: "all",
        overflow: "hidden",
        background: "rgba(255, 255, 255, 0.1)",
        WebkitBackdropFilter: !viewMode ? "blur(6px)" : "none",
        borderRadius: 8,
        transition: "all 0.2s ease",
        border: isColliding
          ? "1.5px solid rgba(255, 80, 80, 0.55)"
          : "1px solid rgba(255, 255, 255, 0.06)",
        boxShadow: isColliding
          ? `0 0 0 1px rgba(255, 80, 80, 0.35), 0 0 18px rgba(255, 80, 80, 0.45), inset 0 0 8px rgba(255, 80, 80, 0.25)`
          : !viewMode
            ? "0 0px 10px rgba(216, 216, 216, 0.18)"
            : "none",
        backdropFilter: isColliding
          ? "blur(6px)"
          : !viewMode
            ? "blur(6px)"
            : "none",
      }}
      onMouseEnter={(e) => {
        if (viewMode) return;
        e.currentTarget.style.boxShadow =
          "8px 8px 20px rgba(207, 200, 200, 0.15)";
      }}
      onMouseLeave={(e) => {
        if (viewMode) return;
        e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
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
            transform: "translate(-50%, -50%)",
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

export default WidgetItem;
