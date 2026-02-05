"use client";

import React from "react";
import { useDrop, useDragLayer } from "react-dnd";
import GjsEditor, { Editor } from "@grapesjs/react";
import { store } from "@/src/store/store";
import { AnyGrapeComponent } from "@/src/store/slices/grapeComponents.clice";
import {
  components,
  registerComponents,
} from "@/app/(create-script-wizard)/data/elements";
import { State } from "@/src/store/initialState";
import { useSelector } from "react-redux";
import { selectElement } from "@/src/store/slices/selectedElementSlice";
import { updateElementOnTabWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/updateElementOnTabWidgetTemplateDraftConfigurationsAction";
import { putElementOnTabWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/putElementOnTabWidgetTemplateDraftConfigurationsAction";
import { deleteElementWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/deleteElementWidgetTemplateDraftConfigurationsAction";
import { typeMap } from "../ScriptWizard/config/componentTypes";
import { buildDefaultElementDraft } from "../ScriptWizard/config/elementDefaults";
import { ElementDraft } from "@/src/store/counter/widgetDraftConfigurationsSlice";

interface TabEditorProps {
  sectionId: string;
  tabId: string;
  widgetTemplateDraftId: string;
}

//@ts-ignore
const injectStylesToComponents = (editor: Editor) => {
  const componentTypes = editor.DomComponents.getTypes();
  //@ts-ignore
  componentTypes.forEach((componentType) => {
    const component = editor.DomComponents.getType(componentType.id);

    if (component && component.model) {
      // Находим стили для этого компонента из твоего массива components
      const componentConfig = components.find(
        (c: any) => c.type === componentType.id,
      );

      if (componentConfig && componentConfig.styles) {
        // Добавляем стили к компоненту
        const originalInit = component.model.init;
        component.model.init = function () {
          if (originalInit) {
            originalInit.apply(this);
          }

          // Добавляем стили к компоненту
          this.setStyle(componentConfig.styles);
        };
      }
    }
  });
};
//@ts-ignore
const registerCleanComponents = (editor: Editor) => {
  components.forEach((comp: any) => {
    // Очищаем от функций и script
    if (!comp.component) return;
    const cleanDef = JSON.parse(
      JSON.stringify(comp.component, (key, value) => {
        if (typeof value === "function") return undefined;
        if (key === "script") return undefined;
        if (
          value &&
          typeof value === "object" &&
          value.constructor !== Object
        ) {
          return undefined;
        }
        return value;
      }),
    );

    // Восстанавливаем интерактивность
    if (cleanDef.model?.defaults) {
      cleanDef.model.defaults = {
        ...cleanDef.model.defaults,
        draggable: true,
        resizable: true,
        selectable: true,
        editable: true,
        droppable: true,
        hoverable: true,
        highlightable: true,
      };
    }

    editor.DomComponents.addType(comp.type, cleanDef);
  });
};

export const WidgetTabEditor: React.FC<TabEditorProps> = ({
  sectionId,
  tabId,
  widgetTemplateDraftId,
}) => {
  const editorRef = React.useRef<typeof Editor | null>(null);
  const elementsRef = React.useRef<ElementDraft[]>([]);
  const syncingRef = React.useRef(false);
  const overlayRef = React.useRef<HTMLElement | null>(null);
  const isInitializedRef = React.useRef(false);
  const syncInitDoneRef = React.useRef(false);
  const prevElementsRef = React.useRef<ElementDraft[]>([]);

  const widgetTemplateDraftConfigurations = useSelector(
    (state: State) => state.widgetTemplateDraftConfigurations,
  );

  let elements: ElementDraft[] | [] =
    widgetTemplateDraftConfigurations?.sections
      ?.find((section) => section.draftId === sectionId)
      ?.tabs.find((tab) => tab.draftId === tabId)?.elements || [];

  elementsRef.current = elements;

  React.useEffect(() => {
    const editor = editorRef.current;
    if (!editor || !isInitializedRef.current) return;

    // Сравниваем текущие и предыдущие элементы
    const prevIds = new Set(prevElementsRef.current.map((el) => el.draftId));
    const currentIds = new Set(elements.map((el) => el.draftId));

    // Находим новые элементы
    const newElements = elements.filter((el) => !prevIds.has(el.draftId));

    if (newElements.length > 0) {
      //@ts-ignore
      const wrapper = editor.DomComponents.getWrapper();

      newElements.forEach((el) => {
        const gjsType = (
          Object.keys(typeMap) as Array<keyof typeof typeMap>
        ).find((key) => typeMap[key] === el.type);

        const gjsComponentConfig = gjsType
          ? components.find((c: any) => c.type === gjsType)
          : null;

        if (!gjsComponentConfig) {
          console.warn(`⚠️ [WidgetTabEditor] No config for type: ${gjsType}`);
          return;
        }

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
    }

    // Обновляем предыдущие элементы
    prevElementsRef.current = [...elements];
  }, [elements, tabId]);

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
    //@ts-ignore
    const iframe = editor.Canvas.getFrameEl();
    if (!iframe) return;

    const iframeBody = iframe.contentDocument?.body;
    const disable = isDragging || isOver;

    iframe.style.pointerEvents = disable ? "none" : "auto";
    if (iframeBody) iframeBody.style.pointerEvents = disable ? "none" : "auto";
  }, [isDragging, isOver]);

  const allComponentStyles = React.useMemo(() => {
    const styles = components
      .filter((comp: any) => comp.styles)
      .map((comp: any) => comp.styles)
      .join("\n\n");

    return styles;
  }, []);

  const gjsOptions = React.useMemo(
    () => ({
      height: "300px",
      storageManager: {
        type: "local",
        autosave: true,
        autoload: true,
        stepsBeforeSave: 1,
        options: {
          local: {
            key: `gjs-widget-tab-${widgetTemplateDraftId}-${sectionId}-${tabId}`,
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
        //@ts-ignore
        (editor: Editor) => {
          registerComponents(editor);
          registerCleanComponents(editor);
          injectStylesToComponents(editor);

          editor.on("load", () => {
            const iframe = editor.Canvas.getFrameEl();

            if (iframe?.contentDocument && allComponentStyles) {
              const styleElement =
                iframe.contentDocument.createElement("style");
              styleElement.setAttribute("data-component-styles", "true");
              styleElement.textContent = allComponentStyles;
              iframe.contentDocument.head.appendChild(styleElement);
            }

            const wrapper = editor.getWrapper();

            const existingIds = new Set(
              wrapper
                .components()
                .map((comp: any) => comp.getAttributes()["data-draft-id"]),
            );

            if (wrapper) {
              wrapper.setStyle({
                position: "relative",
                width: "100%",
                height: "100%",
                minHeight: "100px",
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
                canvasEl.parentElement?.style.setProperty(
                  "--gjs-canvas-top",
                  "0px",
                );
                canvasEl.parentElement.appendChild(overlay);
                drop(overlay);
                overlayRef.current = overlay;
              }
            }

            elements.forEach((el) => {
              if (!existingIds.has(el.draftId)) {
                const gjsType = (
                  Object.keys(typeMap) as Array<keyof typeof typeMap>
                ).find((key) => typeMap[key] === el.type);

                const gjsComponentConfig = gjsType
                  ? components.find((c: any) => c.type === gjsType)
                  : null;

                if (gjsComponentConfig) {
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
                }
              }
            });

            prevElementsRef.current = [...elements];
            isInitializedRef.current = true;
          });
        },
      ],
    }),
    [tabId, allComponentStyles, drop, widgetTemplateDraftId, sectionId],
  );

  const onEditor = React.useCallback(
    //@ts-ignore
    (editor: Editor) => {
      editorRef.current = editor;
      //@ts-ignore
      editor.on("component:drag:end", (component) => {
        const view = component.target?.views?.[0];
        const draftId = view?.attr?.["data-draft-id"];

        const targetElem = elementsRef.current.find(
          (el) => el.draftId === draftId,
        );
        if (!targetElem) {
          return;
        }

        const x = component.event.clientX;
        const y = component.event.clientY;

        store.dispatch(
          updateElementOnTabWidgetTemplateDraftConfigurationsAction(
            widgetTemplateDraftId,
            draftId,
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
      //@ts-ignore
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
      //@ts-ignore
      editor.on("component:selected", (cmp) => {
        const draftId = cmp.getAttributes()["data-draft-id"];
        if (draftId) store.dispatch(selectElement(draftId));
      });

      editor.on("component:deselected", () => {
        store.dispatch(selectElement(null));
      });
    },
    [widgetTemplateDraftId, tabId],
  );

  React.useEffect(() => {
    const editor = editorRef.current;
    if (!editor || !isInitializedRef.current || syncInitDoneRef.current) {
      return;
    }

    syncingRef.current = true;
    //@ts-ignore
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
        return;
      }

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
  }, [elements, tabId]);

  React.useEffect(() => {
    return () => {
      store.dispatch(selectElement(null));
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
      className="relative flex-grow overflow-auto"
      style={{
        height: "300px",
        width: "100%",
        backgroundColor: isOver ? "#4444aa60" : "#3D3AB82B",
        padding: "0",
        margin: "0",
        zIndex: "1",
      }}
    >
      <GjsEditor
        grapesjs="https://unpkg.com/grapesjs@0.21.8/dist/grapes.min.js"
        grapesjsCss="https://unpkg.com/grapesjs@0.21.8/dist/css/grapes.min.css"
        //@ts-ignore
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
