import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import { getWidgetTemplateFiles } from "@/src/store/actions/getWidgetTemplateFiles"; // ← ИМПОРТИРУЕМ ЭТОТ ACTION
import { State } from "@/src/store/initialState";
import { useSearchParams } from "next/navigation";
import React, { useState, useEffect } from "react";
import { SyncLoader } from "react-spinners";
import { useSelector } from "react-redux";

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
  const [currentUrl, setCurrentUrl] = useState<string>("");
  const [loadError, setLoadError] = useState<string>("");

  // ← ПОЛУЧАЕМ СПИСОК ФАЙЛОВ ИЗ REDUX STORE (так же как в EditWidget)
  const widgetTemplateFiles = useSelector(
    (state: State) => state.widgetTemplateFiles,
  );

  // ← ЗАГРУЖАЕМ ФАЙЛЫ ПРИ МОНТИРОВАНИИ (используя sourceId виджета)
  useEffect(() => {
    if (widget.sourceId && widget.widgetTemplateId) {
      console.log("📦 Loading widget files for:", widget.widgetTemplateId);
      // Используем тот же action, что и в EditWidget
      // НО: здесь нет draftId, поэтому передаём null или widget.id
      console.log("widget", widget);

      dispatch(getWidgetTemplateFiles(widget.id, widget.sourceId));
    }
  }, [widget.sourceId, widget.widgetTemplateId, dispatch]);

  // 1. Инициализация начального URL (index.html)
  useEffect(() => {
    if (widget.htmlRootUrl) {
      const initialUrl = `${widget.htmlRootUrl}&widgetId=${widget.id}&sessionId=${dashboard?.sessionId}`;
      setCurrentUrl(initialUrl);
      setLoadError("");
    }
  }, [widget.htmlRootUrl, widget.id, dashboard?.sessionId]);

  // 2. КРИТИЧНО: Обработчик навигации между страницами виджета
  useEffect(() => {
    const handleNavigationMessage = (event: MessageEvent) => {
      if (
        event.data?.type === "NAVIGATE_TO_FILE" &&
        event.data?.target &&
        widget.htmlRootUrl &&
        widgetTemplateFiles &&
        widgetTemplateFiles.length > 0
      ) {
        const target = event.data.target;

        console.log("🔍 Navigation request received:");
        console.log("  - Original target:", target);
        console.log(
          "  - Available files:",
          widgetTemplateFiles.map((f) => f.name),
        );

        // Ищем файл по имени или ID
        let foundFile = widgetTemplateFiles.find(
          (f) => f.id === target || f.name === target,
        );

        // Если не нашли, пробуем добавить .html
        if (
          !foundFile &&
          typeof target === "string" &&
          !target.endsWith(".html")
        ) {
          foundFile = widgetTemplateFiles.find(
            (f) => f.name === `${target}.html`,
          );
          console.log("  - Trying with .html extension:", `${target}.html`);
        }

        if (foundFile && foundFile.contentType === "text/html") {
          console.log("✅ Found file:", foundFile.name);

          try {
            // Формируем URL для найденного файла
            const urlObj = new URL(widget.htmlRootUrl);
            const path = urlObj.pathname;

            // Находим базовый путь
            const lastSlashIndex = path.lastIndexOf("/");
            const basePath = path.substring(0, lastSlashIndex + 1);

            // Формируем новый путь с именем найденного файла
            const newPath = `${basePath}${foundFile.name}`;
            urlObj.pathname = newPath;

            // Сохраняем параметры
            if (!urlObj.searchParams.has("widgetId")) {
              urlObj.searchParams.set("widgetId", widget.id);
            }
            if (dashboard?.sessionId && !urlObj.searchParams.has("sessionId")) {
              urlObj.searchParams.set("sessionId", dashboard.sessionId);
            }

            const newUrlWithParams = urlObj.toString();

            console.log("✅ Final navigation URL:", newUrlWithParams);

            setIsLoading(true);
            setLoadError("");
            setCurrentUrl(newUrlWithParams);
          } catch (e) {
            console.error("❌ Error parsing URL:", e);
            setLoadError("Navigation failed");
          }
        } else {
          console.warn("❌ File not found for target:", target);
          console.warn(
            "Available HTML files:",
            widgetTemplateFiles
              .filter((f) => f.contentType === "text/html")
              .map((f) => f.name),
          );
          setLoadError(`File not found: ${target}`);
        }
      }
    };

    window.addEventListener("message", handleNavigationMessage);
    return () => window.removeEventListener("message", handleNavigationMessage);
  }, [
    widget.htmlRootUrl,
    widget.id,
    dashboard?.sessionId,
    widgetTemplateFiles,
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
    <>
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
        // style={{
        //   width: "100%",
        //   height: "100%",
        //   position: "relative",
        //   pointerEvents: "all",
        //   overflow: "hidden",
        //   background: "rgba(255, 255, 255, 0.1)",
        //   backdropFilter: !viewMode ? "blur(6px)" : "none",
        //   WebkitBackdropFilter: !viewMode ? "blur(6px)" : "none",
        //   borderRadius: 8,
        //   border: "1px solid rgba(255, 255, 255, 0.06)",
        //   boxShadow: !viewMode ? "0 0px 10px rgba(216, 216, 216, 0.18)" : "",
        //   transition: "box-shadow 0.3s ease",
        // }}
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
            ? `
      0 0 0 1px rgba(255, 80, 80, 0.35),
      0 0 18px rgba(255, 80, 80, 0.45),
      inset 0 0 8px rgba(255, 80, 80, 0.25)
    `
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
        {isLoading && !loadError && (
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

        {loadError && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              color: "#ff6b6b",
              textAlign: "center",
              zIndex: 10,
            }}
          >
            <div style={{ fontSize: "48px", marginBottom: "10px" }}>⚠️</div>
            <div style={{ fontSize: "16px" }}>Page not found</div>
            <div style={{ fontSize: "12px", marginTop: "5px", opacity: 0.7 }}>
              {loadError}
            </div>
          </div>
        )}

        {currentUrl && (
          <iframe
            key={currentUrl}
            src={currentUrl}
            onLoad={() => {
              setIsLoading(false);
              setLoadError("");
              onWidgetLoad(widget.id);
            }}
            onError={(e) => {
              console.error("❌ Iframe loading error for widget:", widget.id);
              console.error("   URL:", currentUrl);
              setIsLoading(false);
              setLoadError(`File not found: ${currentUrl}`);
            }}
            width="100%"
            style={{
              opacity: isLoading || loadError ? 0 : 1,
              width: "100%",
              height: "100%",
              border: "none",
              borderRadius: 8,
              pointerEvents: viewMode ? "auto" : "none",
              transition: "opacity 0.2s ease-in-out",
            }}
          />
        )}
      </div>
    </>
  );
};

export default WidgetItem;

// import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
// import { appActions } from "@/src/store/slices/app.slice";
// import {
//   dashboardActions,
//   DashboardWidget,
// } from "@/src/store/slices/dashboard.slice";
// import { useSearchParams } from "next/navigation";
// import React, { useState, useEffect } from "react";
// import { SyncLoader } from "react-spinners";

// interface WidgetItemProps {
//   widget: DashboardWidget;
//   onWidgetLoad: (widgetId: string) => void;
// }

// const WidgetItem: React.FC<WidgetItemProps> = ({ widget, onWidgetLoad }) => {
//   const searchParams = useSearchParams();
//   const viewMode = searchParams.get("viewMode") === "true";
//   const dispatch = useAppDispatch();
//   const { dashboard } = useAppSelector((state) => state.dashboard);

//   const [isLoading, setIsLoading] = useState(true);

//   // Храним текущий URL в состоянии, чтобы менять его при навигации
//   const [currentUrl, setCurrentUrl] = useState<string>("");

//   // 1. Инициализация начального URL
//   useEffect(() => {
//     if (widget.htmlRootUrl) {
//       // Формируем базовый URL (обычно это index.html) + параметры сессии
//       const initialUrl = `${widget.htmlRootUrl}&widgetId=${widget.id}&sessionId=${dashboard?.sessionId}`;
//       setCurrentUrl(initialUrl);
//     }
//   }, [widget.htmlRootUrl, widget.id, dashboard?.sessionId]);

//   // 2. Логика навигации (слушаем сообщения от iframe)
//   useEffect(() => {
//     const handleNavigationMessage = (event: MessageEvent) => {
//       // Проверяем тип сообщения (должен совпадать с тем, что отправляет скрипт внутри виджета)
//       if (
//         event.data?.type === "NAVIGATE_TO_FILE" &&
//         event.data?.target &&
//         widget.htmlRootUrl
//       ) {
//         let targetFile = event.data.target;

//         // Если пришло имя без расширения, добавляем .html
//         if (!targetFile.endsWith(".html")) {
//           targetFile += ".html";
//         }

//         try {
//           // Логика подмены файла в URL с использованием API URL для надежности
//           const urlObj = new URL(widget.htmlRootUrl);
//           const path = urlObj.pathname;

//           // Находим путь к папке (убираем текущее имя файла, например index.html)
//           const lastSlashIndex = path.lastIndexOf("/");
//           const basePath = path.substring(0, lastSlashIndex + 1);

//           // Формируем новый путь
//           const newPath = `${basePath}${targetFile}`;
//           urlObj.pathname = newPath;

//           // Убеждаемся, что параметры сессии и виджета сохранены
//           if (!urlObj.searchParams.has("widgetId")) {
//             urlObj.searchParams.set("widgetId", widget.id);
//           }
//           if (dashboard?.sessionId && !urlObj.searchParams.has("sessionId")) {
//             urlObj.searchParams.set("sessionId", dashboard.sessionId);
//           }

//           const newUrlWithParams = urlObj.toString();

//           console.log("Navigating widget to:", newUrlWithParams);

//           setIsLoading(true);
//           setCurrentUrl(newUrlWithParams);
//         } catch (e) {
//           console.error("Error changing widget page:", e);

//           // Фоллбек для случаев, если htmlRootUrl не является полным URL
//           try {
//             const baseUrlStr = widget.htmlRootUrl.split("?")[0];
//             const lastSlashIndex = baseUrlStr.lastIndexOf("/");
//             const basePath = baseUrlStr.substring(0, lastSlashIndex + 1);
//             const newBaseUrl = `${basePath}${targetFile}`;
//             const fallbackUrl = `${newBaseUrl}?widgetId=${widget.id}&sessionId=${dashboard?.sessionId}`;

//             setIsLoading(true);
//             setCurrentUrl(fallbackUrl);
//           } catch (e2) {
//             console.error("Fallback navigation failed:", e2);
//           }
//         }
//       }
//     };

//     window.addEventListener("message", handleNavigationMessage);
//     return () => window.removeEventListener("message", handleNavigationMessage);
//   }, [widget.htmlRootUrl, widget.id, dashboard?.sessionId]);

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
//           backdropFilter: !viewMode ? "blur(6px)" : "none",
//           WebkitBackdropFilter: !viewMode ? "blur(6px)" : "none",
//           borderRadius: 8,
//           border: "1px solid rgba(255, 255, 255, 0.06)",
//           boxShadow: !viewMode ? "0 0px 10px rgba(216, 216, 216, 0.18)" : "",
//           transition: "box-shadow 0.3s ease",
//         }}
//         onMouseEnter={(e) => {
//           if (viewMode) return;
//           e.currentTarget.style.boxShadow =
//             "8px 8px 20px rgba(207, 200, 200, 0.15)";
//         }}
//         onMouseLeave={(e) => {
//           if (viewMode) return;
//           e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
//         }}
//       >
//         {isLoading && (
//           <SyncLoader
//             color="white"
//             size={5}
//             style={{
//               position: "absolute",
//               top: "50%",
//               left: "50%",
//               transform: "translate(-50%, -50%)",
//             }}
//           />
//         )}

//         {/* Рендерим iframe только если есть URL */}
//         {currentUrl && (
//           <iframe
//             src={currentUrl}
//             onLoad={() => {
//               setIsLoading(false);
//               onWidgetLoad(widget.id);
//             }}
//             width="100%"
//             style={{
//               opacity: isLoading ? 0 : 1,
//               width: "100%",
//               height: "100%",
//               border: "none",
//               borderRadius: 8,
//               pointerEvents: viewMode ? "auto" : "none",
//             }}
//           />
//         )}
//       </div>
//     </>
//   );
// };

// export default WidgetItem;
