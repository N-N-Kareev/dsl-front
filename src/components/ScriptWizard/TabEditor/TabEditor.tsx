"use client";

import React from "react";
import { useDrop } from "react-dnd";
import grapesjs, { Editor } from "grapesjs";
import { store } from "@/src/store/store";
import { updateElementTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateElementTabDraftAction";
import { createElementDraftAction } from "@/src/store/actions/ScriptBlockDraft/CreateElementDraftAction";
import { buildDefaultElementDraft } from "../config/elementDefaults";
import { typeMap } from "../config/componentTypes";
import { AnyGrapeComponent } from "@/src/store/slices/grapeComponents.clice";
import { components as gjsComponents } from "@/app/(create-script-wizard)/data/elements";
import { TabElement } from "@/src/store/counter/scriptBlockDraftSlice";
import { State } from "@/src/store/initialState";
import { useSelector } from "react-redux";
import { deleteElementTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/deleteElementTabDraftAction";
import { selectElement } from "@/src/store/slices/selectedElementSlice";

interface TabEditorProps {
  sectionId: string;
  scriptBlockDraftId: string;
  tabId: string;
}

export const TabEditor: React.FC<TabEditorProps> = ({
  sectionId,
  scriptBlockDraftId,
  tabId,
}) => {
  const editorRef = React.useRef<Editor | null>(null);
  const elementsRef = React.useRef<TabElement[]>([]);
  const syncingRef = React.useRef(false);

  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft,
  );

  const elements: TabElement[] | [] =
    scriptBlockDraft?.blockSections
      .find((section) => section.draftId === sectionId)
      ?.tabs.find((tab) => tab.draftId === tabId)?.elements || [];

  elementsRef.current = elements;

  const [{ isOver }, drop] = useDrop({
    accept: "ELEMENT",
    drop: (item: TabElement | AnyGrapeComponent, monitor) => {
      console.log(item);
      const offset = monitor.getClientOffset();
      if (!offset) return;

      const dropTarget = document.getElementById(`tab-${tabId}`);
      if (!dropTarget) return;

      const rect = dropTarget.getBoundingClientRect();
      const x = offset.x - rect.left;
      const y = offset.y - rect.top;

      if (!("styleConfig" in item) && "draftId" in item) {
        store.dispatch(
          updateElementTabDraftAction(
            scriptBlockDraftId,
            item.draftId,
            x,
            y,
            undefined,
            item.name,
            item.width,
            item.height,
            item.metadata,
            item.value,
          ),
        );
      } else {
        const element = buildDefaultElementDraft(
          typeMap[item.type as keyof typeof typeMap],
          item.label || "No name",
        );
        element.x = x;
        element.y = y;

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
    const overlay = document.getElementById(`drop-overlay-${tabId}`);
    if (overlay) {
      drop(overlay);
    }
  }, [drop, tabId]);

  React.useEffect(() => {
    const overlay = document.getElementById(`drop-overlay-${tabId}`);
    if (overlay) {
      overlay.style.pointerEvents = isOver ? "auto" : "none";
      overlay.style.background = isOver ? "rgba(68,68,170,0.3)" : "transparent";
    }
  }, [isOver, tabId]);

  // init GrapesJS
  React.useEffect(() => {
    const containerId = `tab-${tabId}`;
    const container = document.getElementById(containerId);
    if (!container) return;
    if (editorRef.current) return;

    const editor = grapesjs.init({
      container: `#${containerId}`,
      storageManager: false,
      panels: { defaults: [] },
      styleManager: { sectors: [] },
      // blockManager: { appendTo: false },
      selectorManager: { componentFirst: true },
      dragMode: "absolute",
    });

    editor.on("load", () => {
      const canvasDoc = editor.Canvas.getDocument();
      const canvasEl = editor.Canvas.getElement();
      const body = editor.Canvas.getBody();
      const wrapper = editor.getWrapper();

      if (canvasEl && canvasEl.parentElement) {
        let overlay = document.getElementById(`drop-overlay-${tabId}`);
        if (!overlay) {
          overlay = document.createElement("div");
          overlay.id = `drop-overlay-${tabId}`;
          overlay.style.position = "absolute";
          overlay.style.inset = "0";
          overlay.style.zIndex = "9999";
          overlay.style.pointerEvents = "none";
          canvasEl.parentElement.appendChild(overlay);
        }
      }

      if (canvasDoc) {
        const html = canvasDoc.documentElement;
        html.style.margin = "0";
        html.style.padding = "0";
        html.style.height = "100%";
      }

      if (canvasEl) {
        canvasEl.parentElement?.style.setProperty("--gjs-canvas-top", "0px");
        canvasEl.parentElement?.style.setProperty("--gjs-left-width", "0px");
        canvasEl.style.width = "100%";
        canvasEl.style.height = "100%";
        canvasEl.style.display = "block";
      }

      if (body) {
        body.style.margin = "0";
        body.style.padding = "0";
        body.style.width = "100%";
        body.style.height = "100%";
        body.style.overflowX = "hidden";
        body.style.boxSizing = "border-box";
        body.style.backgroundColor = "#4e31f0ff";
      }

      if (wrapper) {
        wrapper.setStyle({
          position: "relative",
          width: "100%",
          height: "100%",
          minHeight: "200px",
          overflowX: "hidden",
        });
      }
    });

    editor.addStyle(`
      .gjs-cv-canvas {
        overflow-x: hidden !important;
        max-width: 100% !important;
        zIndex: none
      }
    `);

    editorRef.current = editor;

    return () => {
      editor.destroy();
      editorRef.current = null;
    };
  }, [tabId]);

  React.useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    editor.on("component:drag:end", (component) => {
      const targetElem = elementsRef.current.find(
        (el) => el.draftId === component.target.views[0].attr["data-draft-id"],
      );
      if (!targetElem)
        return console.log(
          "No targetElem",
          component.target.views[0].attr["data-draft-id"],
        );

      const x = component.event.clientX;
      const y = component.event.clientY;

      store.dispatch(
        updateElementTabDraftAction(
          scriptBlockDraftId,
          component.target.views[0].attr["data-draft-id"],
          x,
          y,
          undefined,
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

      console.log("Удаляем элемент:", component);

      const draftId = component.getAttributes()["data-draft-id"];
      if (!draftId) return;

      console.log("Удаляем элемент:", draftId);
      store.dispatch(deleteElementTabDraftAction(scriptBlockDraftId, draftId));
    });

    editor.on("component:selected", (cmp) => {
      const draftId = cmp.getAttributes()["data-draft-id"];
      if (draftId) {
        store.dispatch(selectElement(draftId));
      }
    });

    editor.on("component:deselected", () => {
      store.dispatch(selectElement(null));
    });
  }, []);

  // render elements from redux
  React.useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    syncingRef.current = true;
    editor.DomComponents.clear();

    elements.forEach((el) => {
      const gjsType = (
        Object.keys(typeMap) as Array<keyof typeof typeMap>
      ).find((key) => typeMap[key] === el.type);

      const gjsComponentConfig = gjsType
        ? gjsComponents.find((c: any) => c.type === gjsType)
        : null;

      if (!gjsComponentConfig) return;

      editor
        .addComponents({
          ...gjsComponentConfig.content,
          attributes: {
            ...(gjsComponentConfig.content?.attributes || {}),
            "data-draft-id": el.draftId,
          },
          style: {
            position: "absolute",
            top: `${el.y}px`,
            left: `${el.x}px`,
            width: `${el.width * 50}px`,
            height: `${el.height * 50}px`,
          },
        })[0]
        .set("script", gjsComponentConfig.script);

      if (gjsComponentConfig.styles) {
        console.log("gjsComponentConfig.styles", gjsComponentConfig.styles);
        editor.addStyle(gjsComponentConfig.styles);
      }
    });

    syncingRef.current = false;
  }, [elements]);

  return (
    <div
      id={`tab-${tabId}`}
      ref={(node) => {
        if (node) drop(node);
      }}
      className="relative flex-grow overflow-auto"
      style={{
        minHeight: "200px",
        border: "10px solid #ffffffff",
        backgroundColor: isOver ? "#4444aa60" : "#3D3AB82B",
        padding: "0",
        zIndex: "1",
      }}
    >
      {/* Прозрачный слой для DnD */}
      <div
        className="absolute inset-0 z-10"
        style={{
          pointerEvents: isOver ? "auto" : "none",
        }}
      />
    </div>
  );
};
