import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import { useSearchParams } from "next/navigation";
import React, { useState, useEffect, useRef } from "react";
import { SyncLoader } from "react-spinners";

interface WidgetItemProps {
  widget: DashboardWidget;
  onWidgetLoad: (widgetId: string) => void;
  isColliding?: boolean;
}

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
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const htmlUrl = widget.htmlRootUrl
    ? `${widget.htmlRootUrl}&widgetId=${widget.id}&sessionId=${dashboard?.sessionId}`
    : "";

  // Внедряем wz.js после загрузки каждой страницы
  useEffect(() => {
    const handleIframeLoad = () => {
      if (!iframeRef.current?.contentWindow) return;

      const wzJsUrl = new URL(
        "https://app.wizquant.com/lowcode/dashboard-service/api/v1/static/wz.js",
      );
      wzJsUrl.searchParams.append("widgetTemplateId", widget.widgetTemplateId);
      wzJsUrl.searchParams.append("widgetId", widget.id);
      wzJsUrl.searchParams.append("sessionId", dashboard?.sessionId || "");
      // if (dashboard?.apiKey) {
      //   wzJsUrl.searchParams.append("apiKey", dashboard.apiKey);
      // }

      // Отправляем команду iframe для внедрения wz.js
      iframeRef.current.contentWindow.postMessage(
        {
          type: "INJECT_WZ_JS",
          wzJsUrl: wzJsUrl.toString(),
        },
        "*",
      );

      console.log(`✅ [Widget ${widget.id}] wz.js injection requested`);
      setIsLoading(false);
      onWidgetLoad(widget.id);
    };

    const iframe = iframeRef.current;
    if (iframe) {
      iframe.addEventListener("load", handleIframeLoad);
      return () => iframe.removeEventListener("load", handleIframeLoad);
    }
  }, [widget.id, widget.widgetTemplateId, dashboard?.sessionId, onWidgetLoad]);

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
          }}
        />
      )}
      <iframe
        ref={iframeRef}
        src={htmlUrl}
        width="100%"
        style={{
          opacity: isLoading ? 0 : 1,
          width: "100%",
          height: "100%",
          border: "none",
          borderRadius: 8,
          pointerEvents: viewMode ? "auto" : "none",
        }}
      />
    </div>
  );
};

export default WidgetItem;

// import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
// import { appActions } from "@/src/store/slices/app.slice";
// import {
//   dashboardActions,
//   DashboardWidget,
// } from "@/src/store/slices/dashboard.slice";
// import { getPublishedWidgetTemplateFilesRequest } from "@/src/requests/getWidgetTemplateFilesRequest";
// import { getCodeFromWidgetTemplateFile } from "@/src/requests/getCodeFromWidgetTemplateFile";
// import { useSearchParams } from "next/navigation";
// import React, { useState, useEffect } from "react";
// import { SyncLoader } from "react-spinners";

// interface WidgetItemProps {
//   widget: DashboardWidget;
//   onWidgetLoad: (widgetId: string) => void;
//   isColliding?: boolean;
// }

// interface WidgetFile {
//   id: string;
//   name: string;
//   contentType: string;
// }

// // Извлекаем fileVersion из htmlRootUrl
// const extractFileVersion = (htmlRootUrl: string): string | null => {
//   try {
//     const match = htmlRootUrl.match(/\/versions\/([^/]+)\//);
//     return match ? match[1] : null;
//   } catch (e) {
//     console.error("Failed to extract fileVersion:", e);
//     return null;
//   }
// };

// // Генерация blob URL с навигационным скриптом
// const generatePreviewUrl = (
//   html: string,
//   css: string,
//   js: string,
//   widgetId: string,
//   sessionId: string,
//   widgetTemplateId: string,
//   apiKey?: string,
//   hasWzJs: boolean = false, // НОВЫЙ параметр
// ) => {
//   if (!html) return "";
//   let finalHtml = html;

//   // Удаляем существующие ссылки на CSS/JS
//   finalHtml = finalHtml.replace(/<link[^>]+href="[^"]+\.css"[^>]*>/gi, "");
//   finalHtml = finalHtml.replace(
//     /<script[^>]+src="[^"]+\.js"[^>]*><\/script>/gi,
//     "",
//   );

//   // КРИТИЧНО: Внедряем wz.js если он требуется
//   let wzJsScript = "";
//   if (hasWzJs) {
//     const wzJsUrl = new URL(
//       "https://app.wizquant.com/lowcode/dashboard-service/api/v1/static/wz.js"
//     );
//     wzJsUrl.searchParams.append("widgetTemplateId", widgetTemplateId);
//     wzJsUrl.searchParams.append("widgetId", widgetId);
//     wzJsUrl.searchParams.append("sessionId", sessionId);
//     if (apiKey) {
//       wzJsUrl.searchParams.append("apiKey", apiKey);
//     }

//     wzJsScript = `<script src="${wzJsUrl.toString()}"></script>`;
//     console.log(`🔗 [Widget ${widgetId}] Injecting wz.js:`, wzJsUrl.toString());
//   }

//   // Внедряем CSS
//   if (css && css.trim().length > 0) {
//     const styleTag = `<style>\n${css}\n</style>`;
//     if (finalHtml.includes("</head>")) {
//       finalHtml = finalHtml.replace("</head>", `${styleTag}\n</head>`);
//     } else {
//       finalHtml = `${styleTag}\n${finalHtml}`;
//     }
//   }

//   // Внедряем wz.js в <head> перед другими скриптами
//   if (wzJsScript && finalHtml.includes("</head>")) {
//     finalHtml = finalHtml.replace("</head>", `${wzJsScript}\n</head>`);
//   }

//   // Внедряем JS
//   if (js && js.trim().length > 0) {
//     const scriptTag = `<script>\n${js}\n</script>`;
//     if (finalHtml.includes("</body>")) {
//       finalHtml = finalHtml.replace("</body>", `${scriptTag}\n</body>`);
//     } else {
//       finalHtml = `${finalHtml}\n${scriptTag}`;
//     }
//   }

//   // КРИТИЧНО: Внедряем навигационный скрипт
//   const navigationScript = `
//     <script>
//       // Передаём параметры виджета в window для доступа из кода виджета
//       window.widgetId = "${widgetId}";
//       window.sessionId = "${sessionId}";
//       window.widgetTemplateId = "${widgetTemplateId}";

//       document.addEventListener('click', function(e) {
//         const link = e.target.closest('a');
//         if (link) {
//           const target = link.getAttribute('data-href') || link.getAttribute('href');

//           if (target && (target.endsWith('.html') || !target.startsWith('http'))) {
//             e.preventDefault();
//             console.log('📤 Navigation request from widget ${widgetId}:', target);
//             window.parent.postMessage({
//               type: 'NAVIGATE_TO_FILE',
//               target: target,
//               widgetId: "${widgetId}"
//             }, '*');
//           }
//         }
//       });

//       console.log('✅ Navigation script loaded for widget:', window.widgetId);
//     </script>
//   `;

//   if (finalHtml.includes("</body>")) {
//     finalHtml = finalHtml.replace("</body>", `${navigationScript}\n</body>`);
//   } else {
//     finalHtml += navigationScript;
//   }

//   // Обеспечиваем HTML структуру
//   if (!finalHtml.includes("<html") && !finalHtml.includes("<!DOCTYPE")) {
//     finalHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">${wzJsScript}</head><body>${finalHtml}</body></html>`;
//   }

//   const blob = new Blob([finalHtml], { type: "text/html" });
//   return URL.createObjectURL(blob);
// };

// const WidgetItem: React.FC<WidgetItemProps> = ({
//   widget,
//   onWidgetLoad,
//   isColliding,
// }) => {
//   const searchParams = useSearchParams();
//   const viewMode = searchParams.get("viewMode") === "true";
//   const dispatch = useAppDispatch();
//   const { dashboard } = useAppSelector((state) => state.dashboard);

//   const [isLoading, setIsLoading] = useState(true);
//   const [currentUrl, setCurrentUrl] = useState<string>("");
//   const [loadError, setLoadError] = useState<string>("");
//   const [currentFileId, setCurrentFileId] = useState<string>("");

//   // ЛОКАЛЬНОЕ состояние для файлов ЭТОГО виджета
//   const [widgetFiles, setWidgetFiles] = useState<WidgetFile[]>([]);

//   // Контент текущей страницы
//   const [htmlContent, setHtmlContent] = useState<string>("");
//   const [cssContent, setCssContent] = useState<string>("");
//   const [jsContent, setJsContent] = useState<string>("");

//   // НОВОЕ: Состояние для проверки наличия wz.js
//   const [hasWzJs, setHasWzJs] = useState<boolean>(false);

//   // ЗАГРУЖАЕМ ФАЙЛЫ с извлечением fileVersion
//   useEffect(() => {
//     const loadWidgetFiles = async () => {
//       if (!widget.widgetTemplateId || !widget.htmlRootUrl) return;

//       console.log(`🔍 [Widget ${widget.id}] Loading files...`);

//       const fileVersion =
//         (widget as any).fileVersion || extractFileVersion(widget.htmlRootUrl);

//       if (!fileVersion) {
//         console.error("❌ Could not extract fileVersion from htmlRootUrl");
//         return;
//       }

//       console.log(
//         `📦 [Widget ${widget.id}] Loading files for template:`,
//         widget.widgetTemplateId,
//       );
//       console.log(`📌 [Widget ${widget.id}] FileVersion:`, fileVersion);

//       const files = await getPublishedWidgetTemplateFilesRequest(
//         widget.widgetTemplateId,
//         fileVersion,
//       );

//       if (files?.content) {
//         console.log(`✅ [Widget ${widget.id}] Files loaded:`, files.content);
//         setWidgetFiles(files.content);

//         // КРИТИЧНО: Проверяем наличие wz.js в списке файлов
//         const wzJsExists = files.content.some(
//           (f: WidgetFile) => f.name === "wz.js" && f.contentType === "text/javascript"
//         );
//         setHasWzJs(wzJsExists);

//         if (wzJsExists) {
//           console.log(`✅ [Widget ${widget.id}] wz.js detected in files`);
//         } else {
//           console.log(`ℹ️ [Widget ${widget.id}] No wz.js found`);
//         }
//       }
//     };

//     loadWidgetFiles();
//   }, [widget.widgetTemplateId, widget.htmlRootUrl, widget.id]);

//   // 1. Выбираем дефолтный файл для отображения
//   useEffect(() => {
//     if (!widgetFiles || widgetFiles.length === 0) return;
//     if (currentFileId) return;

//     const priorityFile = widgetFiles.find(
//       (f) => f.name === "index.html" || f.name === "home-page.html",
//     );

//     if (priorityFile) {
//       setCurrentFileId(priorityFile.id);
//     } else {
//       const firstHtml = widgetFiles.find((f) => f.contentType === "text/html");
//       if (firstHtml) setCurrentFileId(firstHtml.id);
//     }
//   }, [widgetFiles, currentFileId]);

//   // 2. Загружаем контент текущего файла (HTML + CSS + JS)
//   useEffect(() => {
//     if (!currentFileId || !widgetFiles || widgetFiles.length === 0) return;

//     const loadFileContent = async () => {
//       const htmlFile = widgetFiles.find((f) => f.id === currentFileId);
//       if (!htmlFile) return;

//       console.log(`📄 [Widget ${widget.id}] Loading file:`, htmlFile.name);

//       setHtmlContent("");
//       setCssContent("");
//       setJsContent("");
//       setIsLoading(true);

//       // Загружаем HTML
//       await getCodeFromWidgetTemplateFile(htmlFile.id, setHtmlContent);

//       // Ищем соответствующий CSS и JS по имени
//       const baseName =
//         htmlFile.name.substring(0, htmlFile.name.lastIndexOf(".")) ||
//         htmlFile.name;

//       const cssFile = widgetFiles.find(
//         (f) => f.name === `${baseName}.css` && f.contentType === "text/css",
//       );
//       if (cssFile) {
//         await getCodeFromWidgetTemplateFile(cssFile.id, setCssContent);
//       }

//       const jsFile = widgetFiles.find(
//         (f) =>
//           f.name === `${baseName}.js` && f.contentType === "text/javascript",
//       );
//       if (jsFile) {
//         await getCodeFromWidgetTemplateFile(jsFile.id, setJsContent);
//       }
//     };

//     loadFileContent();
//   }, [currentFileId, widgetFiles, widget.id]);

//   // 3. Генерируем blob URL когда контент загружен
//   useEffect(() => {
//     if (!htmlContent) return;

//     const url = generatePreviewUrl(
//       htmlContent,
//       cssContent,
//       jsContent,
//       widget.id,
//       dashboard?.sessionId || "",
//       widget.widgetTemplateId,
//       dashboard?.apiKey, // Если есть apiKey в dashboard
//       hasWzJs, // КРИТИЧНО: Передаём флаг наличия wz.js
//     );

//     console.log(`🔗 [Widget ${widget.id}] Generated blob URL (hasWzJs: ${hasWzJs})`);
//     setCurrentUrl(url);
//     setLoadError("");

//     return () => {
//       if (url) URL.revokeObjectURL(url);
//     };
//   }, [htmlContent, cssContent, jsContent, widget.id, dashboard?.sessionId, widget.widgetTemplateId, hasWzJs]);

//   // 4. Обработчик навигации от iframe (только для ЭТОГО виджета)
//   useEffect(() => {
//     const handleNavigationMessage = (event: MessageEvent) => {
//       if (
//         event.data?.type === "NAVIGATE_TO_FILE" &&
//         event.data?.widgetId === widget.id &&
//         event.data?.target &&
//         widgetFiles.length > 0
//       ) {
//         const target = event.data.target;

//         console.log(`🔍 [Widget ${widget.id}] Navigation request:`, target);
//         console.log(
//           `  - Available files:`,
//           widgetFiles.map((f) => ({ name: f.name, id: f.id })),
//         );

//         let filename = target;
//         if (filename.includes("/")) {
//           filename = filename.split("/").pop();
//         }

//         let foundFile = widgetFiles.find(
//           (f) => f.id === filename || f.name === filename,
//         );

//         if (
//           !foundFile &&
//           typeof filename === "string" &&
//           !filename.endsWith(".html")
//         ) {
//           foundFile = widgetFiles.find((f) => f.name === `${filename}.html`);
//           console.log("  - Trying with .html extension:", `${filename}.html`);
//         }

//         if (foundFile && foundFile.contentType === "text/html") {
//           console.log(`✅ [Widget ${widget.id}] Found file:`, foundFile.name);
//           setCurrentFileId(foundFile.id);
//         } else {
//           console.warn(`❌ [Widget ${widget.id}] File not found:`, target);
//           setLoadError(`File not found: ${target}`);
//         }
//       }
//     };

//     window.addEventListener("message", handleNavigationMessage);
//     return () => window.removeEventListener("message", handleNavigationMessage);
//   }, [widgetFiles, widget.id]);

//   const onWidgetClick = (widget: DashboardWidget) => async () => {
//     dispatch(appActions.setToolbarIsOpen(false));
//     dispatch(
//       appActions.openToolbarSettings({
//         widgetTemplateId: widget.widgetTemplateId,
//         widgetId: widget.sourceId as string,
//       }),
//     );
//   };

//   return (
//     <>
//       <div
//         onContextMenu={(e) => {
//           e.preventDefault();
//           dispatch(dashboardActions.setMenuTargetEl(widget));
//           dispatch(
//             dashboardActions.setContextMenuCoords({
//               x: e.clientX,
//               y: e.clientY,
//             }),
//           );
//         }}
//         onDoubleClick={onWidgetClick(widget)}
//         style={{
//           width: "100%",
//           height: "100%",
//           position: "relative",
//           pointerEvents: "all",
//           overflow: "hidden",
//           background: "rgba(255, 255, 255, 0.1)",
//           WebkitBackdropFilter: !viewMode ? "blur(6px)" : "none",
//           borderRadius: 8,
//           transition: "all 0.2s ease",
//           border: isColliding
//             ? "1.5px solid rgba(255, 80, 80, 0.55)"
//             : "1px solid rgba(255, 255, 255, 0.06)",
//           boxShadow: isColliding
//             ? `0 0 0 1px rgba(255, 80, 80, 0.35), 0 0 18px rgba(255, 80, 80, 0.45), inset 0 0 8px rgba(255, 80, 80, 0.25)`
//             : !viewMode
//               ? "0 0px 10px rgba(216, 216, 216, 0.18)"
//               : "none",
//           backdropFilter: isColliding
//             ? "blur(6px)"
//             : !viewMode
//               ? "blur(6px)"
//               : "none",
//         }}
//         onMouseEnter={(e) => {
//           if (viewMode || isColliding) return;
//           e.currentTarget.style.boxShadow =
//             "8px 8px 20px rgba(207, 200, 200, 0.15)";
//         }}
//         onMouseLeave={(e) => {
//           if (viewMode || isColliding) return;
//           e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
//         }}
//       >
//         {isLoading && !loadError && (
//           <SyncLoader
//             color="white"
//             size={5}
//             style={{
//               position: "absolute",
//               top: "50%",
//               left: "50%",
//               transform: "translate(-50%, -50%)",
//               zIndex: 10,
//             }}
//           />
//         )}

//         {loadError && (
//           <div
//             style={{
//               position: "absolute",
//               top: "50%",
//               left: "50%",
//               transform: "translate(-50%, -50%)",
//               color: "#ff6b6b",
//               textAlign: "center",
//               zIndex: 10,
//             }}
//           >
//             <div style={{ fontSize: "48px", marginBottom: "10px" }}>⚠️</div>
//             <div style={{ fontSize: "16px" }}>Page not found</div>
//             <div style={{ fontSize: "12px", marginTop: "5px", opacity: 0.7 }}>
//               {loadError}
//             </div>
//           </div>
//         )}

//         {currentUrl && (
//           <iframe
//             key={currentUrl}
//             src={currentUrl}
//             onLoad={() => {
//               setIsLoading(false);
//               setLoadError("");
//               onWidgetLoad(widget.id);
//             }}
//             onError={(e) => {
//               console.error(`❌ [Widget ${widget.id}] Iframe loading error`);
//               setIsLoading(false);
//               setLoadError(`Failed to load widget`);
//             }}
//             width="100%"
//             style={{
//               opacity: isLoading || loadError ? 0 : 1,
//               width: "100%",
//               height: "100%",
//               border: "none",
//               borderRadius: 8,
//               pointerEvents: viewMode ? "auto" : "none",
//               transition: "opacity 0.2s ease-in-out",
//             }}
//           />
//         )}
//       </div>
//     </>
//   );
// };

// export default WidgetItem;

// // import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
// // import { appActions } from "@/src/store/slices/app.slice";
// // import {
// //   dashboardActions,
// //   DashboardWidget,
// // } from "@/src/store/slices/dashboard.slice";
// // import { getPublishedWidgetTemplateFilesRequest } from "@/src/requests/getWidgetTemplateFilesRequest";
// // import { getCodeFromWidgetTemplateFile } from "@/src/requests/getCodeFromWidgetTemplateFile";
// // import { useSearchParams } from "next/navigation";
// // import React, { useState, useEffect } from "react";
// // import { SyncLoader } from "react-spinners";

// // interface WidgetItemProps {
// //   widget: DashboardWidget;
// //   onWidgetLoad: (widgetId: string) => void;
// //   isColliding?: boolean;
// // }

// // interface WidgetFile {
// //   id: string;
// //   name: string;
// //   contentType: string;
// // }

// // // Извлекаем fileVersion из htmlRootUrl
// // const extractFileVersion = (htmlRootUrl: string): string | null => {
// //   try {
// //     const match = htmlRootUrl.match(/\/versions\/([^/]+)\//);
// //     return match ? match[1] : null;
// //   } catch (e) {
// //     console.error("Failed to extract fileVersion:", e);
// //     return null;
// //   }
// // };

// // // Генерация blob URL с навигационным скриптом
// // const generatePreviewUrl = (
// //   html: string,
// //   css: string,
// //   js: string,
// //   widgetId: string,
// //   sessionId: string,
// // ) => {
// //   if (!html) return "";
// //   let finalHtml = html;

// //   // Удаляем существующие ссылки на CSS/JS
// //   finalHtml = finalHtml.replace(/<link[^>]+href="[^"]+\.css"[^>]*>/gi, "");
// //   finalHtml = finalHtml.replace(
// //     /<script[^>]+src="[^"]+\.js"[^>]*><\/script>/gi,
// //     "",
// //   );

// //   // Внедряем CSS
// //   if (css && css.trim().length > 0) {
// //     const styleTag = `<style>\n${css}\n</style>`;
// //     if (finalHtml.includes("</head>")) {
// //       finalHtml = finalHtml.replace("</head>", `${styleTag}\n</head>`);
// //     } else {
// //       finalHtml = `${styleTag}\n${finalHtml}`;
// //     }
// //   }

// //   // Внедряем JS
// //   if (js && js.trim().length > 0) {
// //     const scriptTag = `<script>\n${js}\n</script>`;
// //     if (finalHtml.includes("</body>")) {
// //       finalHtml = finalHtml.replace("</body>", `${scriptTag}\n</body>`);
// //     } else {
// //       finalHtml = `${finalHtml}\n${scriptTag}`;
// //     }
// //   }

// //   // КРИТИЧНО: Внедряем навигационный скрипт
// //   const navigationScript = `
// //     <script>
// //       // Передаём параметры виджета в window для доступа из кода виджета
// //       window.widgetId = "${widgetId}";
// //       window.sessionId = "${sessionId}";

// //       document.addEventListener('click', function(e) {
// //         const link = e.target.closest('a');
// //         if (link) {
// //           const target = link.getAttribute('data-href') || link.getAttribute('href');

// //           if (target && (target.endsWith('.html') || !target.startsWith('http'))) {
// //             e.preventDefault();
// //             console.log('📤 Navigation request from widget ${widgetId}:', target);
// //             window.parent.postMessage({
// //               type: 'NAVIGATE_TO_FILE',
// //               target: target,
// //               widgetId: "${widgetId}"
// //             }, '*');
// //           }
// //         }
// //       });

// //       console.log('✅ Navigation script loaded for widget:', window.widgetId);
// //     </script>
// //   `;

// //   if (finalHtml.includes("</body>")) {
// //     finalHtml = finalHtml.replace("</body>", `${navigationScript}\n</body>`);
// //   } else {
// //     finalHtml += navigationScript;
// //   }

// //   // Обеспечиваем HTML структуру
// //   if (!finalHtml.includes("<html") && !finalHtml.includes("<!DOCTYPE")) {
// //     finalHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"></head><body>${finalHtml}</body></html>`;
// //   }

// //   const blob = new Blob([finalHtml], { type: "text/html" });
// //   return URL.createObjectURL(blob);
// // };

// // const WidgetItem: React.FC<WidgetItemProps> = ({
// //   widget,
// //   onWidgetLoad,
// //   isColliding,
// // }) => {
// //   const searchParams = useSearchParams();
// //   const viewMode = searchParams.get("viewMode") === "true";
// //   const dispatch = useAppDispatch();
// //   const { dashboard } = useAppSelector((state) => state.dashboard);

// //   const [isLoading, setIsLoading] = useState(true);
// //   const [currentUrl, setCurrentUrl] = useState<string>("");
// //   const [loadError, setLoadError] = useState<string>("");
// //   const [currentFileId, setCurrentFileId] = useState<string>("");

// //   // ЛОКАЛЬНОЕ состояние для файлов ЭТОГО виджета
// //   const [widgetFiles, setWidgetFiles] = useState<WidgetFile[]>([]);

// //   // Контент текущей страницы
// //   const [htmlContent, setHtmlContent] = useState<string>("");
// //   const [cssContent, setCssContent] = useState<string>("");
// //   const [jsContent, setJsContent] = useState<string>("");

// //   // ЗАГРУЖАЕМ ФАЙЛЫ с извлечением fileVersion
// //   useEffect(() => {
// //     const loadWidgetFiles = async () => {
// //       if (!widget.widgetTemplateId || !widget.htmlRootUrl) return;

// //       console.log(`🔍 [Widget ${widget.id}] Loading files...`);

// //       const fileVersion =
// //         (widget as any).fileVersion || extractFileVersion(widget.htmlRootUrl);

// //       if (!fileVersion) {
// //         console.error("❌ Could not extract fileVersion from htmlRootUrl");
// //         return;
// //       }

// //       console.log(
// //         `📦 [Widget ${widget.id}] Loading files for template:`,
// //         widget.widgetTemplateId,
// //       );
// //       console.log(`📌 [Widget ${widget.id}] FileVersion:`, fileVersion);

// //       const files = await getPublishedWidgetTemplateFilesRequest(
// //         widget.widgetTemplateId,
// //         fileVersion,
// //       );

// //       if (files?.content) {
// //         console.log(`✅ [Widget ${widget.id}] Files loaded:`, files.content);
// //         setWidgetFiles(files.content); // ← ЛОКАЛЬНОЕ состояние
// //       }
// //     };

// //     loadWidgetFiles();
// //   }, [widget.widgetTemplateId, widget.htmlRootUrl, widget.id]);

// //   // 1. Выбираем дефолтный файл для отображения
// //   useEffect(() => {
// //     if (!widgetFiles || widgetFiles.length === 0) return;
// //     if (currentFileId) return;

// //     const priorityFile = widgetFiles.find(
// //       (f) => f.name === "index.html" || f.name === "home-page.html",
// //     );

// //     if (priorityFile) {
// //       setCurrentFileId(priorityFile.id);
// //     } else {
// //       const firstHtml = widgetFiles.find((f) => f.contentType === "text/html");
// //       if (firstHtml) setCurrentFileId(firstHtml.id);
// //     }
// //   }, [widgetFiles, currentFileId]);

// //   // 2. Загружаем контент текущего файла (HTML + CSS + JS)
// //   useEffect(() => {
// //     if (!currentFileId || !widgetFiles || widgetFiles.length === 0) return;

// //     const loadFileContent = async () => {
// //       const htmlFile = widgetFiles.find((f) => f.id === currentFileId);
// //       if (!htmlFile) return;

// //       console.log(`📄 [Widget ${widget.id}] Loading file:`, htmlFile.name);

// //       setHtmlContent("");
// //       setCssContent("");
// //       setJsContent("");
// //       setIsLoading(true);

// //       // Загружаем HTML
// //       await getCodeFromWidgetTemplateFile(htmlFile.id, setHtmlContent);

// //       // Ищем соответствующий CSS и JS по имени
// //       const baseName =
// //         htmlFile.name.substring(0, htmlFile.name.lastIndexOf(".")) ||
// //         htmlFile.name;

// //       const cssFile = widgetFiles.find(
// //         (f) => f.name === `${baseName}.css` && f.contentType === "text/css",
// //       );
// //       if (cssFile) {
// //         await getCodeFromWidgetTemplateFile(cssFile.id, setCssContent);
// //       }

// //       const jsFile = widgetFiles.find(
// //         (f) =>
// //           f.name === `${baseName}.js` && f.contentType === "text/javascript",
// //       );
// //       if (jsFile) {
// //         await getCodeFromWidgetTemplateFile(jsFile.id, setJsContent);
// //       }
// //     };

// //     loadFileContent();
// //   }, [currentFileId, widgetFiles, widget.id]);

// //   // 3. Генерируем blob URL когда контент загружен
// //   useEffect(() => {
// //     if (!htmlContent) return;

// //     const url = generatePreviewUrl(
// //       htmlContent,
// //       cssContent,
// //       jsContent,
// //       widget.id,
// //       dashboard?.sessionId || "",
// //     );

// //     console.log(`🔗 [Widget ${widget.id}] Generated blob URL`);
// //     setCurrentUrl(url);
// //     setLoadError("");

// //     return () => {
// //       if (url) URL.revokeObjectURL(url);
// //     };
// //   }, [htmlContent, cssContent, jsContent, widget.id, dashboard?.sessionId]);

// //   // 4. Обработчик навигации от iframe (только для ЭТОГО виджета)
// //   useEffect(() => {
// //     const handleNavigationMessage = (event: MessageEvent) => {
// //       // Проверяем, что сообщение для ЭТОГО виджета
// //       if (
// //         event.data?.type === "NAVIGATE_TO_FILE" &&
// //         event.data?.widgetId === widget.id &&
// //         event.data?.target &&
// //         widgetFiles.length > 0
// //       ) {
// //         const target = event.data.target;

// //         console.log(`🔍 [Widget ${widget.id}] Navigation request:`, target);
// //         console.log(
// //           `  - Available files:`,
// //           widgetFiles.map((f) => ({ name: f.name, id: f.id })),
// //         );

// //         // Извлекаем имя файла из пути
// //         let filename = target;
// //         if (filename.includes("/")) {
// //           filename = filename.split("/").pop();
// //         }

// //         // Ищем файл
// //         let foundFile = widgetFiles.find(
// //           (f) => f.id === filename || f.name === filename,
// //         );

// //         if (
// //           !foundFile &&
// //           typeof filename === "string" &&
// //           !filename.endsWith(".html")
// //         ) {
// //           foundFile = widgetFiles.find((f) => f.name === `${filename}.html`);
// //           console.log("  - Trying with .html extension:", `${filename}.html`);
// //         }

// //         if (foundFile && foundFile.contentType === "text/html") {
// //           console.log(`✅ [Widget ${widget.id}] Found file:`, foundFile.name);
// //           setCurrentFileId(foundFile.id);
// //         } else {
// //           console.warn(`❌ [Widget ${widget.id}] File not found:`, target);
// //           setLoadError(`File not found: ${target}`);
// //         }
// //       }
// //     };

// //     window.addEventListener("message", handleNavigationMessage);
// //     return () => window.removeEventListener("message", handleNavigationMessage);
// //   }, [widgetFiles, widget.id]);

// //   const onWidgetClick = (widget: DashboardWidget) => async () => {
// //     dispatch(appActions.setToolbarIsOpen(false));
// //     dispatch(
// //       appActions.openToolbarSettings({
// //         widgetTemplateId: widget.widgetTemplateId,
// //         widgetId: widget.sourceId as string,
// //       }),
// //     );
// //   };

// //   return (
// //     <>
// //       <div
// //         onContextMenu={(e) => {
// //           e.preventDefault();
// //           dispatch(dashboardActions.setMenuTargetEl(widget));
// //           dispatch(
// //             dashboardActions.setContextMenuCoords({
// //               x: e.clientX,
// //               y: e.clientY,
// //             }),
// //           );
// //         }}
// //         onDoubleClick={onWidgetClick(widget)}
// //         style={{
// //           width: "100%",
// //           height: "100%",
// //           position: "relative",
// //           pointerEvents: "all",
// //           overflow: "hidden",
// //           background: "rgba(255, 255, 255, 0.1)",
// //           WebkitBackdropFilter: !viewMode ? "blur(6px)" : "none",
// //           borderRadius: 8,
// //           transition: "all 0.2s ease",
// //           border: isColliding
// //             ? "1.5px solid rgba(255, 80, 80, 0.55)"
// //             : "1px solid rgba(255, 255, 255, 0.06)",
// //           boxShadow: isColliding
// //             ? `0 0 0 1px rgba(255, 80, 80, 0.35), 0 0 18px rgba(255, 80, 80, 0.45), inset 0 0 8px rgba(255, 80, 80, 0.25)`
// //             : !viewMode
// //               ? "0 0px 10px rgba(216, 216, 216, 0.18)"
// //               : "none",
// //           backdropFilter: isColliding
// //             ? "blur(6px)"
// //             : !viewMode
// //               ? "blur(6px)"
// //               : "none",
// //         }}
// //         onMouseEnter={(e) => {
// //           if (viewMode || isColliding) return;
// //           e.currentTarget.style.boxShadow =
// //             "8px 8px 20px rgba(207, 200, 200, 0.15)";
// //         }}
// //         onMouseLeave={(e) => {
// //           if (viewMode || isColliding) return;
// //           e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
// //         }}
// //       >
// //         {isLoading && !loadError && (
// //           <SyncLoader
// //             color="white"
// //             size={5}
// //             style={{
// //               position: "absolute",
// //               top: "50%",
// //               left: "50%",
// //               transform: "translate(-50%, -50%)",
// //               zIndex: 10,
// //             }}
// //           />
// //         )}

// //         {loadError && (
// //           <div
// //             style={{
// //               position: "absolute",
// //               top: "50%",
// //               left: "50%",
// //               transform: "translate(-50%, -50%)",
// //               color: "#ff6b6b",
// //               textAlign: "center",
// //               zIndex: 10,
// //             }}
// //           >
// //             <div style={{ fontSize: "48px", marginBottom: "10px" }}>⚠️</div>
// //             <div style={{ fontSize: "16px" }}>Page not found</div>
// //             <div style={{ fontSize: "12px", marginTop: "5px", opacity: 0.7 }}>
// //               {loadError}
// //             </div>
// //           </div>
// //         )}

// //         {currentUrl && (
// //           <iframe
// //             key={currentUrl}
// //             src={currentUrl}
// //             onLoad={() => {
// //               setIsLoading(false);
// //               setLoadError("");
// //               onWidgetLoad(widget.id);
// //             }}
// //             onError={(e) => {
// //               console.error(`❌ [Widget ${widget.id}] Iframe loading error`);
// //               setIsLoading(false);
// //               setLoadError(`Failed to load widget`);
// //             }}
// //             width="100%"
// //             style={{
// //               opacity: isLoading || loadError ? 0 : 1,
// //               width: "100%",
// //               height: "100%",
// //               border: "none",
// //               borderRadius: 8,
// //               pointerEvents: viewMode ? "auto" : "none",
// //               transition: "opacity 0.2s ease-in-out",
// //             }}
// //           />
// //         )}
// //       </div>
// //     </>
// //   );
// // };

// // export default WidgetItem;

// // // import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
// // // import { appActions } from "@/src/store/slices/app.slice";
// // // import {
// // //   dashboardActions,
// // //   DashboardWidget,
// // // } from "@/src/store/slices/dashboard.slice";
// // // import { getPublishedWidgetTemplateFilesRequest } from "@/src/requests/getWidgetTemplateFilesRequest";
// // // import { getCodeFromWidgetTemplateFile } from "@/src/requests/getCodeFromWidgetTemplateFile";
// // // import { useSearchParams } from "next/navigation";
// // // import React, { useState, useEffect } from "react";
// // // import { SyncLoader } from "react-spinners";

// // // interface WidgetItemProps {
// // //   widget: DashboardWidget;
// // //   onWidgetLoad: (widgetId: string) => void;
// // //   isColliding?: boolean;
// // // }

// // // interface WidgetFile {
// // //   id: string;
// // //   name: string;
// // //   contentType: string;
// // // }

// // // // Извлекаем fileVersion из htmlRootUrl
// // // const extractFileVersion = (htmlRootUrl: string): string | null => {
// // //   try {
// // //     const match = htmlRootUrl.match(/\/versions\/([^/]+)\//);
// // //     return match ? match[1] : null;
// // //   } catch (e) {
// // //     console.error("Failed to extract fileVersion:", e);
// // //     return null;
// // //   }
// // // };

// // // // Генерация blob URL с навигационным скриптом
// // // const generatePreviewUrl = (
// // //   html: string,
// // //   css: string,
// // //   js: string,
// // //   widgetId: string,
// // //   sessionId: string,
// // // ) => {
// // //   if (!html) return "";
// // //   let finalHtml = html;

// // //   // Удаляем существующие ссылки на CSS/JS
// // //   finalHtml = finalHtml.replace(/<link[^>]+href="[^"]+\.css"[^>]*>/gi, "");
// // //   finalHtml = finalHtml.replace(
// // //     /<script[^>]+src="[^"]+\.js"[^>]*><\/script>/gi,
// // //     "",
// // //   );

// // //   // Внедряем CSS
// // //   if (css && css.trim().length > 0) {
// // //     const styleTag = `<style>\n${css}\n</style>`;
// // //     if (finalHtml.includes("</head>")) {
// // //       finalHtml = finalHtml.replace("</head>", `${styleTag}\n</head>`);
// // //     } else {
// // //       finalHtml = `${styleTag}\n${finalHtml}`;
// // //     }
// // //   }

// // //   // Внедряем JS
// // //   if (js && js.trim().length > 0) {
// // //     const scriptTag = `<script>\n${js}\n</script>`;
// // //     if (finalHtml.includes("</body>")) {
// // //       finalHtml = finalHtml.replace("</body>", `${scriptTag}\n</body>`);
// // //     } else {
// // //       finalHtml = `${finalHtml}\n${scriptTag}`;
// // //     }
// // //   }

// // //   // КРИТИЧНО: Внедряем навигационный скрипт
// // //   const navigationScript = `
// // //     <script>
// // //       // Передаём параметры виджета в window для доступа из кода виджета
// // //       window.widgetId = "${widgetId}";
// // //       window.sessionId = "${sessionId}";

// // //       document.addEventListener('click', function(e) {
// // //         const link = e.target.closest('a');
// // //         if (link) {
// // //           const target = link.getAttribute('data-href') || link.getAttribute('href');

// // //           if (target && (target.endsWith('.html') || !target.startsWith('http'))) {
// // //             e.preventDefault();
// // //             console.log('📤 Navigation request from widget ${widgetId}:', target);
// // //             window.parent.postMessage({
// // //               type: 'NAVIGATE_TO_FILE',
// // //               target: target,
// // //               widgetId: "${widgetId}"
// // //             }, '*');
// // //           }
// // //         }
// // //       });

// // //       console.log('✅ Navigation script loaded for widget:', window.widgetId);
// // //     </script>
// // //   `;

// // //   if (finalHtml.includes("</body>")) {
// // //     finalHtml = finalHtml.replace("</body>", `${navigationScript}\n</body>`);
// // //   } else {
// // //     finalHtml += navigationScript;
// // //   }

// // //   // Обеспечиваем HTML структуру
// // //   if (!finalHtml.includes("<html") && !finalHtml.includes("<!DOCTYPE")) {
// // //     finalHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"></head><body>${finalHtml}</body></html>`;
// // //   }

// // //   const blob = new Blob([finalHtml], { type: "text/html" });
// // //   return URL.createObjectURL(blob);
// // // };

// // // const WidgetItem: React.FC<WidgetItemProps> = ({
// // //   widget,
// // //   onWidgetLoad,
// // //   isColliding,
// // // }) => {
// // //   const searchParams = useSearchParams();
// // //   const viewMode = searchParams.get("viewMode") === "true";
// // //   const dispatch = useAppDispatch();
// // //   const { dashboard } = useAppSelector((state) => state.dashboard);

// // //   const [isLoading, setIsLoading] = useState(true);
// // //   const [currentUrl, setCurrentUrl] = useState<string>("");
// // //   const [loadError, setLoadError] = useState<string>("");
// // //   const [currentFileId, setCurrentFileId] = useState<string>("");

// // //   // ЛОКАЛЬНОЕ состояние для файлов ЭТОГО виджета
// // //   const [widgetFiles, setWidgetFiles] = useState<WidgetFile[]>([]);

// // //   // Контент текущей страницы
// // //   const [htmlContent, setHtmlContent] = useState<string>("");
// // //   const [cssContent, setCssContent] = useState<string>("");
// // //   const [jsContent, setJsContent] = useState<string>("");

// // //   // ЗАГРУЖАЕМ ФАЙЛЫ с извлечением fileVersion
// // //   useEffect(() => {
// // //     const loadWidgetFiles = async () => {
// // //       if (!widget.widgetTemplateId || !widget.htmlRootUrl) return;

// // //       console.log(`🔍 [Widget ${widget.id}] Loading files...`);

// // //       const fileVersion =
// // //         (widget as any).fileVersion || extractFileVersion(widget.htmlRootUrl);

// // //       if (!fileVersion) {
// // //         console.error("❌ Could not extract fileVersion from htmlRootUrl");
// // //         return;
// // //       }

// // //       console.log(
// // //         `📦 [Widget ${widget.id}] Loading files for template:`,
// // //         widget.widgetTemplateId,
// // //       );
// // //       console.log(`📌 [Widget ${widget.id}] FileVersion:`, fileVersion);

// // //       const files = await getPublishedWidgetTemplateFilesRequest(
// // //         widget.widgetTemplateId,
// // //         fileVersion,
// // //       );

// // //       if (files?.content) {
// // //         console.log(`✅ [Widget ${widget.id}] Files loaded:`, files.content);
// // //         setWidgetFiles(files.content); // ← ЛОКАЛЬНОЕ состояние
// // //       }
// // //     };

// // //     loadWidgetFiles();
// // //   }, [widget.widgetTemplateId, widget.htmlRootUrl, widget.id]);

// // //   // 1. Выбираем дефолтный файл для отображения
// // //   useEffect(() => {
// // //     if (!widgetFiles || widgetFiles.length === 0) return;
// // //     if (currentFileId) return;

// // //     const priorityFile = widgetFiles.find(
// // //       (f) => f.name === "index.html" || f.name === "home-page.html",
// // //     );

// // //     if (priorityFile) {
// // //       setCurrentFileId(priorityFile.id);
// // //     } else {
// // //       const firstHtml = widgetFiles.find((f) => f.contentType === "text/html");
// // //       if (firstHtml) setCurrentFileId(firstHtml.id);
// // //     }
// // //   }, [widgetFiles, currentFileId]);

// // //   // 2. Загружаем контент текущего файла (HTML + CSS + JS)
// // //   useEffect(() => {
// // //     if (!currentFileId || !widgetFiles || widgetFiles.length === 0) return;

// // //     const loadFileContent = async () => {
// // //       const htmlFile = widgetFiles.find((f) => f.id === currentFileId);
// // //       if (!htmlFile) return;

// // //       console.log(`📄 [Widget ${widget.id}] Loading file:`, htmlFile.name);

// // //       setHtmlContent("");
// // //       setCssContent("");
// // //       setJsContent("");
// // //       setIsLoading(true);

// // //       // Загружаем HTML
// // //       await getCodeFromWidgetTemplateFile(htmlFile.id, setHtmlContent);

// // //       // Ищем соответствующий CSS и JS по имени
// // //       const baseName =
// // //         htmlFile.name.substring(0, htmlFile.name.lastIndexOf(".")) ||
// // //         htmlFile.name;

// // //       const cssFile = widgetFiles.find(
// // //         (f) => f.name === `${baseName}.css` && f.contentType === "text/css",
// // //       );
// // //       if (cssFile) {
// // //         await getCodeFromWidgetTemplateFile(cssFile.id, setCssContent);
// // //       }

// // //       const jsFile = widgetFiles.find(
// // //         (f) =>
// // //           f.name === `${baseName}.js` && f.contentType === "text/javascript",
// // //       );
// // //       if (jsFile) {
// // //         await getCodeFromWidgetTemplateFile(jsFile.id, setJsContent);
// // //       }
// // //     };

// // //     loadFileContent();
// // //   }, [currentFileId, widgetFiles, widget.id]);

// // //   // 3. Генерируем blob URL когда контент загружен
// // //   useEffect(() => {
// // //     if (!htmlContent) return;

// // //     const url = generatePreviewUrl(
// // //       htmlContent,
// // //       cssContent,
// // //       jsContent,
// // //       widget.id,
// // //       dashboard?.sessionId || "",
// // //     );

// // //     console.log(`🔗 [Widget ${widget.id}] Generated blob URL`);
// // //     setCurrentUrl(url);
// // //     setLoadError("");

// // //     return () => {
// // //       if (url) URL.revokeObjectURL(url);
// // //     };
// // //   }, [htmlContent, cssContent, jsContent, widget.id, dashboard?.sessionId]);

// // //   // 4. Обработчик навигации от iframe (только для ЭТОГО виджета)
// // //   useEffect(() => {
// // //     const handleNavigationMessage = (event: MessageEvent) => {
// // //       // Проверяем, что сообщение для ЭТОГО виджета
// // //       if (
// // //         event.data?.type === "NAVIGATE_TO_FILE" &&
// // //         event.data?.widgetId === widget.id &&
// // //         event.data?.target &&
// // //         widgetFiles.length > 0
// // //       ) {
// // //         const target = event.data.target;

// // //         console.log(`🔍 [Widget ${widget.id}] Navigation request:`, target);
// // //         console.log(
// // //           `  - Available files:`,
// // //           widgetFiles.map((f) => ({ name: f.name, id: f.id })),
// // //         );

// // //         // Извлекаем имя файла из пути
// // //         let filename = target;
// // //         if (filename.includes("/")) {
// // //           filename = filename.split("/").pop();
// // //         }

// // //         // Ищем файл
// // //         let foundFile = widgetFiles.find(
// // //           (f) => f.id === filename || f.name === filename,
// // //         );

// // //         if (
// // //           !foundFile &&
// // //           typeof filename === "string" &&
// // //           !filename.endsWith(".html")
// // //         ) {
// // //           foundFile = widgetFiles.find((f) => f.name === `${filename}.html`);
// // //           console.log("  - Trying with .html extension:", `${filename}.html`);
// // //         }

// // //         if (foundFile && foundFile.contentType === "text/html") {
// // //           console.log(`✅ [Widget ${widget.id}] Found file:`, foundFile.name);
// // //           setCurrentFileId(foundFile.id);
// // //         } else {
// // //           console.warn(`❌ [Widget ${widget.id}] File not found:`, target);
// // //           setLoadError(`File not found: ${target}`);
// // //         }
// // //       }
// // //     };

// // //     window.addEventListener("message", handleNavigationMessage);
// // //     return () => window.removeEventListener("message", handleNavigationMessage);
// // //   }, [widgetFiles, widget.id]);

// // //   const onWidgetClick = (widget: DashboardWidget) => async () => {
// // //     dispatch(appActions.setToolbarIsOpen(false));
// // //     dispatch(
// // //       appActions.openToolbarSettings({
// // //         widgetTemplateId: widget.widgetTemplateId,
// // //         widgetId: widget.sourceId as string,
// // //       }),
// // //     );
// // //   };

// // //   return (
// // //     <>
// // //       <div
// // //         onContextMenu={(e) => {
// // //           e.preventDefault();
// // //           dispatch(dashboardActions.setMenuTargetEl(widget));
// // //           dispatch(
// // //             dashboardActions.setContextMenuCoords({
// // //               x: e.clientX,
// // //               y: e.clientY,
// // //             }),
// // //           );
// // //         }}
// // //         onDoubleClick={onWidgetClick(widget)}
// // //         style={{
// // //           width: "100%",
// // //           height: "100%",
// // //           position: "relative",
// // //           pointerEvents: "all",
// // //           overflow: "hidden",
// // //           background: "rgba(255, 255, 255, 0.1)",
// // //           WebkitBackdropFilter: !viewMode ? "blur(6px)" : "none",
// // //           borderRadius: 8,
// // //           transition: "all 0.2s ease",
// // //           border: isColliding
// // //             ? "1.5px solid rgba(255, 80, 80, 0.55)"
// // //             : "1px solid rgba(255, 255, 255, 0.06)",
// // //           boxShadow: isColliding
// // //             ? `0 0 0 1px rgba(255, 80, 80, 0.35), 0 0 18px rgba(255, 80, 80, 0.45), inset 0 0 8px rgba(255, 80, 80, 0.25)`
// // //             : !viewMode
// // //               ? "0 0px 10px rgba(216, 216, 216, 0.18)"
// // //               : "none",
// // //           backdropFilter: isColliding
// // //             ? "blur(6px)"
// // //             : !viewMode
// // //               ? "blur(6px)"
// // //               : "none",
// // //         }}
// // //         onMouseEnter={(e) => {
// // //           if (viewMode || isColliding) return;
// // //           e.currentTarget.style.boxShadow =
// // //             "8px 8px 20px rgba(207, 200, 200, 0.15)";
// // //         }}
// // //         onMouseLeave={(e) => {
// // //           if (viewMode || isColliding) return;
// // //           e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
// // //         }}
// // //       >
// // //         {isLoading && !loadError && (
// // //           <SyncLoader
// // //             color="white"
// // //             size={5}
// // //             style={{
// // //               position: "absolute",
// // //               top: "50%",
// // //               left: "50%",
// // //               transform: "translate(-50%, -50%)",
// // //               zIndex: 10,
// // //             }}
// // //           />
// // //         )}

// // //         {loadError && (
// // //           <div
// // //             style={{
// // //               position: "absolute",
// // //               top: "50%",
// // //               left: "50%",
// // //               transform: "translate(-50%, -50%)",
// // //               color: "#ff6b6b",
// // //               textAlign: "center",
// // //               zIndex: 10,
// // //             }}
// // //           >
// // //             <div style={{ fontSize: "48px", marginBottom: "10px" }}>⚠️</div>
// // //             <div style={{ fontSize: "16px" }}>Page not found</div>
// // //             <div style={{ fontSize: "12px", marginTop: "5px", opacity: 0.7 }}>
// // //               {loadError}
// // //             </div>
// // //           </div>
// // //         )}

// // //         {currentUrl && (
// // //           <iframe
// // //             key={currentUrl}
// // //             src={currentUrl}
// // //             onLoad={() => {
// // //               setIsLoading(false);
// // //               setLoadError("");
// // //               onWidgetLoad(widget.id);
// // //             }}
// // //             onError={(e) => {
// // //               console.error(`❌ [Widget ${widget.id}] Iframe loading error`);
// // //               setIsLoading(false);
// // //               setLoadError(`Failed to load widget`);
// // //             }}
// // //             width="100%"
// // //             style={{
// // //               opacity: isLoading || loadError ? 0 : 1,
// // //               width: "100%",
// // //               height: "100%",
// // //               border: "none",
// // //               borderRadius: 8,
// // //               pointerEvents: viewMode ? "auto" : "none",
// // //               transition: "opacity 0.2s ease-in-out",
// // //             }}
// // //           />
// // //         )}
// // //       </div>
// // //     </>
// // //   );
// // // };

// // // export default WidgetItem;
