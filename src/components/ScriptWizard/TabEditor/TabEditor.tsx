"use client";

import React from "react";
import { useDrop, useDragLayer } from "react-dnd";
import GjsEditor, { Editor } from "@grapesjs/react";
import { store } from "@/src/store/store";
import { updateElementTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateElementTabDraftAction";
import { createElementDraftAction } from "@/src/store/actions/ScriptBlockDraft/CreateElementDraftAction";
import { buildDefaultElementDraft } from "../config/elementDefaults";
import { typeMap } from "../config/componentTypes";
import { AnyGrapeComponent } from "@/src/store/slices/grapeComponents.clice";
import {
  components,
  registerComponents,
} from "@/app/(create-script-wizard)/data/elements";
import { TabElement } from "@/src/store/counter/scriptBlockDraftSlice";
import { State } from "@/src/store/initialState";
import { useSelector } from "react-redux";
import { deleteElementTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/deleteElementTabDraftAction";
import { selectElement } from "@/src/store/slices/selectedElementSlice";

interface TabEditorProps {
  sectionId: string;
  scriptBlockDraftId: string;
  tabId: string;
  targetSection: "CONFIGURATION" | "BLOCK";
}

export const TabEditor: React.FC<TabEditorProps> = ({
  sectionId,
  scriptBlockDraftId,
  tabId,
  targetSection,
}) => {
  const editorRef = React.useRef<Editor | null>(null);
  const elementsRef = React.useRef<TabElement[]>([]);
  const syncingRef = React.useRef(false);
  const overlayRef = React.useRef<HTMLElement | null>(null);
  const isInitializedRef = React.useRef(false);
  const syncInitDoneRef = React.useRef(false); // ✅ чтобы начальный синк не повторять

  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft,
  );

  const currentType =
    targetSection === "BLOCK" ? "blockSections" : "configurationSections";

  const elements: TabElement[] =
    scriptBlockDraft?.[currentType]
      .find((section) => section.draftId === sectionId)
      ?.tabs.find((tab) => tab.draftId === tabId)?.elements || [];

  elementsRef.current = elements;

  console.log("%c[TabEditor] render", "color:#0bf", {
    sectionId,
    tabId,
    elementsCount: elements.length,
  });

  const { isDragging } = useDragLayer((monitor) => ({
    isDragging: monitor.isDragging(),
  }));

  const [{ isOver }, drop] = useDrop({
    accept: "ELEMENT",
    drop: (item: TabElement | AnyGrapeComponent, monitor) => {
      const offset = monitor.getClientOffset();
      if (!offset) return;

      const dropTarget = document.getElementById(`tab-${tabId}`);
      if (!dropTarget) return;

      const rect = dropTarget.getBoundingClientRect();
      const x = offset.x - rect.left;
      const y = offset.y - rect.top;

      console.log("%c[TabEditor] DROP", "color:#fa0", { tabId, item, x, y });

      if (!("styleConfig" in item) && "draftId" in item) {
        // перетаскивание уже существующего элемента
        store.dispatch(
          updateElementTabDraftAction(
            scriptBlockDraftId,
            item.draftId,
            x,
            y,
            item.name,
            item.width,
            item.height,
            item.metadata,
            item.value,
          ),
        );
      } else {
        // дропаут блок из палитры
        const element = buildDefaultElementDraft(
          typeMap[item.type as keyof typeof typeMap],
          item.label || "No name",
        );
        element.x = x;
        element.y = y;

        console.log("[TabEditor] Creating element draft:", element);

        store.dispatch(
          createElementDraftAction({
            scriptBlockDraftId,
            tabId,
            element,
          }),
        );
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  React.useEffect(() => {
    const overlay = overlayRef.current;
    if (overlay) {
      overlay.style.pointerEvents = isOver ? "auto" : "none";
      overlay.style.background = isOver ? "rgba(68,68,170,0.3)" : "transparent";
    }
  }, [isOver]);

  // Управление pointer-events на iframe
  React.useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    const iframe = editor.Canvas.getFrameEl();
    if (!iframe) return;

    const iframeBody = iframe.contentDocument?.body;
    const disable = isDragging || isOver;

    console.log("%c[TabEditor] iframe pointerEvents", "color:#f0f", {
      tabId,
      disable,
    });

    iframe.style.pointerEvents = disable ? "none" : "auto";
    if (iframeBody) iframeBody.style.pointerEvents = disable ? "none" : "auto";
  }, [isDragging, isOver]);

  const allComponentStyles = React.useMemo(() => {
    const styles = components
      .filter((comp: any) => comp.styles)
      .map((comp: any) => comp.styles)
      .join("\n\n");

    console.log(
      "%c[TabEditor] allComponentStyles length",
      "color:#0a0",
      styles.length,
    );
    return styles;
  }, []);

  const gjsOptions = React.useMemo(
    () => ({
      height: "100%",
      storageManager: {
        type: "local",
        autosave: true, // Автосохранение при изменениях
        autoload: true, // Автозагрузка при init
        stepsBeforeSave: 1, // Сохранять после 1 изменения
        options: {
          local: {
            key: `gjs-tab-${scriptBlockDraftId}-${sectionId}-${tabId}`, // ✅ Уникальный ключ на таб
          },
        },
      },

      panels: { defaults: [] },
      styleManager: { sectors: [] },
      selectorManager: { componentFirst: true },
      dragMode: "absolute",
      canvas: {
        styles: [],
        scripts: ["https://cdn.jsdelivr.net/npm/chart.js"],
        frameStyle: `
        body {
          background-color: #4e31f0ff;
          margin: 0;
          padding: 0;
          width: 100%;
          height: 100%;
          overflow-x: hidden;
          box-sizing: border-box;
        }
        .gjs-cv-canvas {
          overflow-x: hidden !important;
          max-width: 100% !important;
        }
      `,
      },
      plugins: [
        (editor: Editor) => {
          console.log("%c[TabEditor] plugin init", "color:#0ff", { tabId });

          registerComponents(editor);

          editor.on("load", () => {
            console.log("%c[TabEditor] editor.load", "color:#0ff", { tabId });

            const iframe = editor.Canvas.getFrameEl();

            if (iframe?.contentDocument && allComponentStyles) {
              const styleElement =
                iframe.contentDocument.createElement("style");
              styleElement.setAttribute("data-component-styles", "true");
              styleElement.textContent = allComponentStyles;
              iframe.contentDocument.head.appendChild(styleElement);

              console.log("✅ Styles injected into iframe for tab:", tabId);
            }

            const wrapper = editor.getWrapper();
            if (wrapper) {
              wrapper.setStyle({
                position: "relative",
                width: "100%",
                height: "100%",
                minHeight: "200px",
                overflowX: "hidden",
              });
            }

            const canvasEl = editor.Canvas.getElement();
            if (canvasEl?.parentElement) {
              let overlay = document.getElementById(`drop-overlay-${tabId}`);
              if (!overlay) {
                overlay = document.createElement("div");
                overlay.id = `drop-overlay-${tabId}`;
                overlay.style.position = "absolute";
                overlay.style.inset = "0";
                overlay.style.zIndex = "9999";
                overlay.style.pointerEvents = "none";
                canvasEl.parentElement.appendChild(overlay);
                drop(overlay);
                overlayRef.current = overlay;
              }
            }

            isInitializedRef.current = true;
            console.log(
              "%c[TabEditor] editor fully initialized",
              "color:#0ff",
              { tabId },
            );
          });
        },
      ],
    }),
    [tabId, allComponentStyles, drop],
  );

  const onEditor = React.useCallback(
    (editor: Editor) => {
      editorRef.current = editor;

      console.log("%c[TabEditor] onEditor", "color:#0ff", { tabId });

      editor.on("component:drag:end", (component) => {
        const view = component.target?.views?.[0];
        const draftId = view?.attr?.["data-draft-id"];

        console.log("%c[TabEditor] component:drag:end", "color:#fa0", {
          tabId,
          draftId,
          component,
        });

        const targetElem = elementsRef.current.find(
          (el) => el.draftId === draftId,
        );
        if (!targetElem) {
          console.warn(
            "[TabEditor] drag:end — targetElem not found in elementsRef",
            { draftId, elementsRef: elementsRef.current },
          );
          return;
        }

        const x = component.event.clientX;
        const y = component.event.clientY;

        store.dispatch(
          updateElementTabDraftAction(
            scriptBlockDraftId,
            draftId,
            x,
            y,
            targetElem.name,
            targetElem.width,
            targetElem.height,
            targetElem.metadata,
            targetElem.value,
          ),
        );
      });

      editor.on("component:remove", (component) => {
        if (syncingRef.current) return;

        const draftId = component.getAttributes()["data-draft-id"];
        console.log("%c[TabEditor] component:remove", "color:#f55", {
          tabId,
          draftId,
        });
        if (!draftId) return;

        store.dispatch(
          deleteElementTabDraftAction(scriptBlockDraftId, draftId),
        );
      });

      editor.on("component:selected", (cmp) => {
        const draftId = cmp.getAttributes()["data-draft-id"];
        console.log("%c[TabEditor] component:selected", "color:#5f5", {
          tabId,
          draftId,
        });
        if (draftId) store.dispatch(selectElement(draftId));
      });

      editor.on("component:deselected", () => {
        console.log("%c[TabEditor] component:deselected", "color:#5f5", {
          tabId,
        });
        store.dispatch(selectElement(null));
      });
    },
    [scriptBlockDraftId, tabId],
  );

  // ✅ МЯГКИЙ начальный синк: только один раз после init
  React.useEffect(() => {
    const editor = editorRef.current;
    if (!editor || !isInitializedRef.current || syncInitDoneRef.current) {
      console.log("%c[TabEditor] initial sync skipped", "color:#888", {
        tabId,
        ready: !!editor,
        init: isInitializedRef.current,
        done: syncInitDoneRef.current,
      });
      return;
    }

    console.log("%c[TabEditor] initial sync START", "color:#0f0", {
      tabId,
      elementsCount: elements.length,
    });

    syncingRef.current = true;

    const wrapper = editor.DomComponents.getWrapper();
    wrapper.components().reset(); // очищаем только при самом первом синке

    elements.forEach((el) => {
      const gjsType = (
        Object.keys(typeMap) as Array<keyof typeof typeMap>
      ).find((key) => typeMap[key] === el.type);

      const gjsComponentConfig = gjsType
        ? components.find((c: any) => c.type === gjsType)
        : null;

      if (!gjsComponentConfig) {
        console.warn(`⚠️ [TabEditor] No config for type: ${gjsType}`);
        return;
      }

      console.log("%c[TabEditor] initial add component", "color:#0f0", {
        tabId,
        draftId: el.draftId,
        type: gjsComponentConfig.type,
      });

      wrapper.append({
        type: gjsComponentConfig.type,
        attributes: {
          "data-draft-id": el.draftId,
        },
        style: {
          position: "absolute",
          top: `${el.y}px`,
          left: `${el.x}px`,
          width: `${el.width * 50}px`,
          height: `${el.height * 50}px`,
        },
      });
    });

    syncingRef.current = false;
    syncInitDoneRef.current = true;

    console.log("%c[TabEditor] initial sync END", "color:#0f0", { tabId });
  }, [elements, tabId]);

  React.useEffect(() => {
    return () => {
      console.log("%c[TabEditor] unmount", "color:#f0f", { tabId });
      const overlay = document.getElementById(`drop-overlay-${tabId}`);
      if (overlay?.parentElement) {
        overlay.parentElement.removeChild(overlay);
      }
      overlayRef.current = null;
      isInitializedRef.current = false;
      syncInitDoneRef.current = false;
    };
  }, [tabId]);

  return (
    <div
      id={`tab-${tabId}`}
      ref={(node) => {
        if (node) drop(node);
      }}
      className="relative flex-grow overflow-hidden"
      style={{
        minHeight: "200px",
        border: "10px solid #4e31f0ff",
        backgroundColor: isOver ? "#4444aa60" : "#3D3AB82B",
        padding: 0,
        zIndex: 1,
      }}
    >
      <GjsEditor
        grapesjs="https://unpkg.com/grapesjs@0.21.8/dist/grapes.min.js"
        grapesjsCss="https://unpkg.com/grapesjs@0.21.8/dist/css/grapes.min.css"
        options={gjsOptions}
        onEditor={onEditor}
      >
        <div
          id={`static-overlay-${tabId}`}
          className="absolute inset-0 z-10"
          style={{
            pointerEvents: isOver ? "auto" : "none",
          }}
        />
      </GjsEditor>
    </div>
  );
};
