"use client";

import React from "react";
import { useDrop, useDragLayer } from "react-dnd";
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

  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft,
  );

  const currentType =
    targetSection === "BLOCK" ? "blockSections" : "configurationSections";

  const elements: TabElement[] | [] =
    scriptBlockDraft?.[currentType]
      .find((section) => section.draftId === sectionId)
      ?.tabs.find((tab) => tab.draftId === tabId)?.elements || [];

  elementsRef.current = elements;

  // Track dragging state globally
  const { isDragging } = useDragLayer((monitor) => ({
    isDragging: monitor.isDragging(),
  }));

  // React-dnd drop handling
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

      if (!("styleConfig" in item) && "draftId" in item) {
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
        const element = buildDefaultElementDraft(
          typeMap[item.type as keyof typeof typeMap],
          item.label || "No name",
        );
        element.x = x;
        element.y = y;

        console.log("Creating element:", element);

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
      overlayRef.current = overlay;
    }
  }, [drop, tabId]);

  React.useEffect(() => {
    const overlay = overlayRef.current;
    if (overlay) {
      overlay.style.pointerEvents = isOver ? "auto" : "none";
      overlay.style.background = isOver ? "rgba(68,68,170,0.3)" : "transparent";
    }
  }, [isOver]);

  React.useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    const iframe = editor.Canvas.getFrameEl();
    if (!iframe) return;

    const iframeBody = iframe.contentDocument?.body;
    const disable = isDragging || isOver;

    iframe.style.pointerEvents = disable ? "none" : "auto";
    if (iframeBody) iframeBody.style.pointerEvents = disable ? "none" : "auto";
  }, [isDragging, isOver]);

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
      selectorManager: { componentFirst: true },
      dragMode: "absolute",
    });

    editor.on("load", () => {
      const canvasEl = editor.Canvas.getElement();
      const body = editor.Canvas.getBody();
      const wrapper = editor.getWrapper();

      let overlay = document.getElementById(`drop-overlay-${tabId}`);
      if (!overlay && canvasEl?.parentElement) {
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
        z-index: none;
      }
    `);

    editorRef.current = editor;

    return () => {
      const overlay = document.getElementById(`drop-overlay-${tabId}`);
      if (overlay?.parentElement) overlay.parentElement.removeChild(overlay);

      try {
        const iframe = editor.Canvas.getFrameEl();
        if (iframe) iframe.style.pointerEvents = "auto";
        const iframeBody = iframe.contentDocument?.body;
        if (iframeBody) iframeBody.style.pointerEvents = "auto";
      } catch {}

      editor.destroy();
      editorRef.current = null;
      overlayRef.current = null;
    };
  }, [tabId, drop]);

  React.useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    editor.on("component:drag:end", (component) => {
      const view = component.target?.views?.[0];
      const draftId = view?.attr?.["data-draft-id"];

      const targetElem = elementsRef.current.find(
        (el) => el.draftId === draftId,
      );
      if (!targetElem) return;

      const x = component.event.clientX;
      const y = component.event.clientY;
      console.log("elemTarget", targetElem);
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
      if (!draftId) return;

      store.dispatch(deleteElementTabDraftAction(scriptBlockDraftId, draftId));
    });

    editor.on("component:selected", (cmp) => {
      const draftId = cmp.getAttributes()["data-draft-id"];
      if (draftId) store.dispatch(selectElement(draftId));
    });

    editor.on("component:deselected", () => {
      store.dispatch(selectElement(null));
    });
  }, []);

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
        border: "10px solid #4e31f0ff",
        backgroundColor: isOver ? "#4444aa60" : "#3D3AB82B",
        padding: 0,
        zIndex: 1,
      }}
    >
      <div
        id={`static-overlay-${tabId}`}
        className="absolute inset-0 z-10"
        style={{
          pointerEvents: isOver ? "auto" : "none",
        }}
      />
    </div>
  );
};
