"use client";

import React, { useEffect, useRef } from "react";
import grapesjs, { Editor } from "grapesjs";
import { store } from "@/src/store/store";
import { updateElementTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateElementTabDraftAction";
import { registerComponents } from "@/app/(create-script-wizard)/data/elements";
import "grapesjs/dist/css/grapes.min.css";

interface SimpleGrapesCanvasProps {
  tabId: string;
  elements: any[];
  scriptBlockDraftId: string;
}

export const SimpleGrapesCanvas: React.FC<SimpleGrapesCanvasProps> = ({
  tabId,
  elements,
  scriptBlockDraftId,
}) => {
  const editorRef = useRef<Editor | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInitializedRef = useRef(false);

  useEffect(() => {
    if (!containerRef.current || editorRef.current || isInitializedRef.current)
      return;

    console.log(`🚀 Initializing GrapesJS editor for tab: ${tabId}`);

    // МИНИМАЛЬНАЯ конфигурация
    const editor = grapesjs.init({
      container: containerRef.current,
      // ОТКЛЮЧАЕМ ВСЕ лишнее
      storageManager: false,
      styleManager: false,
      selectorManager: false,
      blockManager: false,
      traitManager: false,
      layerManager: false,
      deviceManager: false,
      assetManager: false,
      panels: { defaults: [] },
      canvas: {
        styles: [],
      },
      plugins: [],
      pluginsOpts: {},
      dragMode: "absolute",
      // КРИТИЧНО: отключаем авторендер компонентов
      autoRender: false,
    });

    // Регистрируем компоненты ОДИН РАЗ
    registerComponents(editor);

    editor.on("load", () => {
      console.log(`✅ Editor ${tabId} loaded`);
      isInitializedRef.current = true;

      // Настраиваем iframe
      const iframe = editor.Canvas.getFrameEl();
      const body = editor.Canvas.getBody();

      if (iframe) {
        iframe.style.width = "100%";
        iframe.style.height = "100%";
        iframe.style.border = "none";
        iframe.style.background = "transparent";
      }

      if (body) {
        body.style.margin = "0";
        body.style.padding = "0";
        body.style.backgroundColor = "#4e31f0ff";
        body.style.minHeight = "200px";
        body.style.position = "relative";
      }

      // Добавляем базовые стили в iframe
      addBasicStylesToIframe(editor);

      // Загружаем элементы
      loadElementsIntoEditor(editor);
    });

    // Обработчик перетаскивания
    editor.on("component:drag:end", (component) => {
      if (!component?.target) return;

      const draftId = component.target.getAttributes()?.["data-draft-id"];
      if (!draftId) return;

      const style = component.target.getStyle();
      const left = parseInt(style.left) || 0;
      const top = parseInt(style.top) || 0;
      const width = parseInt(style.width) || 50;
      const height = parseInt(style.height) || 50;

      // Находим элемент
      const element = elements.find((el) => el.draftId === draftId);
      if (!element) return;

      console.log(`📦 Updating element ${draftId}: x=${left}, y=${top}`);

      store.dispatch(
        updateElementTabDraftAction(
          scriptBlockDraftId,
          draftId,
          left,
          top,
          element.name,
          width / 50,
          height / 50,
          element.metadata,
          element.value,
        ),
      );
    });

    editorRef.current = editor;

    return () => {
      if (editorRef.current) {
        console.log(`🗑️ Destroying editor for tab: ${tabId}`);
        try {
          editorRef.current.destroy();
        } catch (e) {
          console.error("Error destroying editor:", e);
        }
        editorRef.current = null;
        isInitializedRef.current = false;
      }
    };
  }, [tabId, scriptBlockDraftId]);

  // Функция добавления базовых стилей в iframe
  const addBasicStylesToIframe = (editor: Editor) => {
    const iframe = editor.Canvas.getFrameEl();
    if (!iframe?.contentDocument) return;

    const styles = `
      /* Базовые стили для элементов */
      * {
        box-sizing: border-box;
      }
      
      [data-draft-id] {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        position: absolute !important;
        background-color: white !important;
        border: 1px solid #ccc !important;
        min-width: 50px !important;
        min-height: 30px !important;
        padding: 8px !important;
        cursor: move !important;
        z-index: 1 !important;
      }
      
      .gjs-selected {
        outline: 2px solid #563dff !important;
        outline-offset: 2px !important;
      }
      
      /* Стили для разных типов элементов */
      [data-type*="button"] {
        background-color: #007bff !important;
        color: white !important;
        border-radius: 4px !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        text-align: center !important;
      }
      
      [data-type*="input"], [data-type*="text"] {
        background-color: white !important;
        border: 1px solid #ddd !important;
        border-radius: 4px !important;
        padding: 8px 12px !important;
      }
      
      [data-type*="label"] {
        background-color: transparent !important;
        border: none !important;
        color: #333 !important;
        font-weight: bold !important;
        padding: 4px !important;
      }
      
      /* Заставляем элементы быть видимыми */
      body {
        background-color: #4e31f0ff !important;
        position: relative !important;
        min-height: 200px !important;
      }
    `;

    const styleEl = document.createElement("style");
    styleEl.textContent = styles;
    iframe.contentDocument.head.appendChild(styleEl);

    console.log("🎨 Basic styles added to iframe");
  };

  // Функция загрузки элементов в редактор
  const loadElementsIntoEditor = (editor: Editor) => {
    if (!editor || !editor.getWrapper) {
      console.error("Editor not ready");
      return;
    }

    const wrapper = editor.getWrapper();
    if (!wrapper) {
      console.error("Wrapper not found");
      return;
    }

    console.log(`📥 Loading ${elements.length} elements into editor`);

    // Очищаем только элементы этой вкладки
    try {
      wrapper.components().forEach((comp: any) => {
        if (comp.getAttributes()?.["data-tab-id"] === tabId) {
          wrapper.removeChild(comp, { silent: true });
        }
      });
    } catch (e) {
      console.warn("Error clearing components:", e);
    }

    // Добавляем элементы
    elements.forEach((el) => {
      try {
        console.log(
          `➕ Adding element: ${el.draftId} (${el.type}) at ${el.x},${el.y}`,
        );

        const component = editor.Components.addComponent({
          type: el.type,
          tagName: "div",
          attributes: {
            "data-draft-id": el.draftId,
            "data-tab-id": tabId,
            "data-type": el.type,
            "data-element": "true",
          },
          style: {
            position: "absolute",
            top: `${el.y}px`,
            left: `${el.x}px`,
            width: `${el.width * 50}px`,
            height: `${el.height * 50}px`,
            // Явно задаем стили для видимости
            backgroundColor: "white",
            border: "1px solid #ccc",
            padding: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            cursor: "move",
            zIndex: "1",
          },
          content: el.name || el.type,
          draggable: true,
          droppable: false,
          selectable: true,
          resizable: true,
        });

        // Принудительно рендерим компонент
        if (component.view?.render) {
          component.view.render();
        }

        console.log(`✅ Element ${el.draftId} added successfully`);
      } catch (error) {
        console.error(`❌ Failed to add element ${el.draftId}:`, error);
      }
    });

    // Принудительно обновляем редактор
    setTimeout(() => {
      editor.refresh();
      console.log("🔄 Editor refreshed");
    }, 100);
  };

  // Обновляем элементы при изменении
  useEffect(() => {
    if (editorRef.current && isInitializedRef.current) {
      console.log(`🔄 Updating elements for tab ${tabId}:`, elements.length);
      loadElementsIntoEditor(editorRef.current);
    }
  }, [elements, tabId]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      style={{
        backgroundColor: "#4e31f0ff",
        minHeight: "200px",
        position: "relative",
      }}
    />
  );
};
