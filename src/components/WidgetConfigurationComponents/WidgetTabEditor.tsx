"use client";

import React from "react";
import { useDrop, useDragLayer } from "react-dnd";
import grapesjs, { Editor } from "grapesjs";
import { store } from "@/src/store/store";
import { AnyGrapeComponent } from "@/src/store/slices/grapeComponents.clice";
import { components as gjsComponents } from "@/app/(create-script-wizard)/data/elements";
import { State } from "@/src/store/initialState";
import { useSelector } from "react-redux";
import { selectElement } from "@/src/store/slices/selectedElementSlice";
import { updateElementOnTabWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/updateElementOnTabWidgetTemplateDraftConfigurationsAction";
import { putElementOnTabWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/putElementOnTabWidgetTemplateDraftConfigurationsAction";
import { deleteElementWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/deleteElementWidgetTemplateDraftConfigurationsAction";
import { Element } from "@/src/store/counter/widgetConfigurationsSlice";
import { typeMap } from "../ScriptWizard/config/componentTypes";
import { buildDefaultElementDraft } from "../ScriptWizard/config/elementDefaults";
import { ElementDraft } from "@/src/store/counter/widgetDraftConfigurationsSlice";

interface TabEditorProps {
  sectionId: string;
  tabId: string;
  widgetTemplateDraftId: string;
  targetSection: "CONFIGURATION" | "BLOCK";
}

export const WidgetTabEditor: React.FC<TabEditorProps> = ({
  sectionId,
  tabId,
  targetSection,
  widgetTemplateDraftId,
}) => {
  const editorRef = React.useRef<Editor | null>(null);
  const elementsRef = React.useRef<ElementDraft[]>([]);
  const syncingRef = React.useRef(false);
  const overlayRef = React.useRef<HTMLElement | null>(null);

  const widgetTemplateDraftConfigurations = useSelector(
    (state: State) => state.widgetTemplateDraftConfigurations,
  );

  const elements: ElementDraft[] | [] =
    widgetTemplateDraftConfigurations?.sections
      ?.find((section) => section.draftId === sectionId)
      ?.tabs.find((tab) => tab.draftId === tabId)?.elements || [];

  elementsRef.current = elements;

  // Держим общее состояние перетаскивания
  const { isDragging } = useDragLayer((monitor) => ({
    isDragging: monitor.isDragging(),
  }));

  const [{ isOver }, drop] = useDrop({
    accept: "ELEMENT",
    drop: (item: ElementDraft | AnyGrapeComponent, monitor) => {
      const offset = monitor.getClientOffset();
      if (!offset) return;

      const dropTarget = document.getElementById(`tab-${tabId}`);
      if (!dropTarget) return;

      const rect = dropTarget.getBoundingClientRect();
      const x = offset.x - rect.left;
      const y = offset.y - rect.top;

      if (!("styleConfig" in item) && "draftId" in item) {
        store.dispatch(
          updateElementOnTabWidgetTemplateDraftConfigurationsAction(
            widgetTemplateDraftId,
            item.draftId,
            item.metadata,
            item.name,
            x,
            y,
            item.width,
            item.height,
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
          putElementOnTabWidgetTemplateDraftConfigurationsAction(
            widgetTemplateDraftId,
            tabId,
            element.type,
            element.metadata,
            element.name,
            x,
            y,
            element.width,
            element.height,
            element.value,
          ),
        );
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  // Overlay для DnD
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

  // Отключаем GrapesJS во время DnD через pointer-events у iframe и body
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

  // Инициализация GrapesJS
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

      // Overlay поверх канвы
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
      try {
        const overlay = document.getElementById(`drop-overlay-${tabId}`);
        if (overlay?.parentElement) overlay.parentElement.removeChild(overlay);
      } catch {}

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

  // Подписки на события компонентов
  React.useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    editor.on("component:drag:end", (component) => {
      const targetViews = component.target?.views || [];
      const view = targetViews[0];
      const draftAttr = view?.attr?.["data-draft-id"];
      const targetElem = elementsRef.current.find(
        (el) => el.draftId === draftAttr,
      );
      if (!targetElem) return;

      const x = component.event.clientX;
      const y = component.event.clientY;

      store.dispatch(
        updateElementOnTabWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraftId,
          draftAttr,
          targetElem.metadata,
          targetElem.name,
          x,
          y,
          targetElem.width,
          targetElem.height,
          targetElem.value,
        ),
      );
    });

    editor.on("component:remove", (component) => {
      if (syncingRef.current) return;

      const draftId = component.getAttributes()["data-draft-id"];
      if (!draftId) return;

      store.dispatch(
        deleteElementWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraftId,
          draftId,
        ),
      );
    });

    editor.on("component:selected", (cmp) => {
      const draftId = cmp.getAttributes()["data-draft-id"];
      if (draftId) store.dispatch(selectElement(draftId));
    });

    editor.on("component:deselected", () => {
      store.dispatch(selectElement(null));
    });
  }, [widgetTemplateDraftId]);

  // Render элементов из Redux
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

      if (gjsComponentConfig.styles) editor.addStyle(gjsComponentConfig.styles);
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
        maxHeight: "100%",
        border: "10px solid #4e31f0ff",
        backgroundColor: isOver ? "#4444aa60" : "#3D3AB82B",
        padding: "0",
        zIndex: "1",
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
