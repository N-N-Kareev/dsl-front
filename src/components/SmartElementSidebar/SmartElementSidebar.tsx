// components/SmartElementSidebar/SmartElementSidebar.tsx

"use client";

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { store } from "@/src/store/store";
import { updateElementTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateElementTabDraftAction";
import { RenderField } from "../SideBarUPD/helpers/renderMetadataValueField";

// Глобальный редактор (используем тот же, что в TabEditor)
declare global {
  interface Window {
    grapesEditor: any;
  }
}

export const SmartElementSidebar: React.FC = () => {
  const selectedElementId = useSelector(
    (state: State) => state.selectedElement.elementId,
  );

  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft,
  );

  const [activeTab, setActiveTab] = useState<"grapes" | "custom">("grapes");
  const [grapesTraits, setGrapesTraits] = useState<any[]>([]);

  const element =
    selectedElementId && scriptBlockDraft
      ? scriptBlockDraft.configurationSections
          .flatMap((s) => s.tabs.flatMap((t) => t.elements))
          .find((el) => el.draftId === selectedElementId)
      : null;

  // Когда выбирается элемент, активируем GrapesJS панель трейтов
  useEffect(() => {
    if (!element || !window.grapesEditor) return;

    // Находим компонент в GrapesJS
    const allComponents = window.grapesEditor.DomComponents.getComponents();
    const grapesComponent = allComponents.find(
      (comp: any) =>
        comp.getAttributes()["data-tab-element-id"] === element.draftId,
    );

    if (grapesComponent) {
      // Активируем панель трейтов GrapesJS
      window.grapesEditor.select(grapesComponent);

      // Получаем трейты для отображения
      const traits = grapesComponent.getTraits();
      setGrapesTraits(traits || []);

      // Переключаем на GrapesJS вкладку
      setActiveTab("grapes");
    }
  }, [element]);

  if (!element) return null;

  const handleChangeMetadata = (key: string, value: any) => {
    store.dispatch(
      updateElementTabDraftAction(
        scriptBlockDraft?.draftId,
        element.draftId,
        element.x,
        element.y,
        undefined,
        element.name,
        element.width,
        element.height,
        { ...element.metadata, [key]: value },
        element.value,
      ),
    );
  };

  const handleChangeValue = (key: string, value: any) => {
    store.dispatch(
      updateElementTabDraftAction(
        scriptBlockDraft?.draftId,
        element.draftId,
        element.x,
        element.y,
        undefined,
        element.name,
        element.width,
        element.height,
        element.metadata,
        { ...element.value, [key]: value },
      ),
    );
  };

  return (
    <div className="w-80 h-full bg-[#262b34] text-white flex flex-col">
      {/* Заголовок */}
      <div className="p-4 border-b border-gray-700">
        <h3 className="text-lg font-semibold">Element Settings</h3>
        <p className="text-sm text-gray-400 mt-1">{element.type}</p>
      </div>

      {/* Переключение между GrapesJS и кастомными настройками */}
      <div className="flex border-b border-gray-700">
        <button
          className={`flex-1 py-2 text-center ${activeTab === "grapes" ? "bg-[#4170FF]" : "hover:bg-gray-700"}`}
          onClick={() => setActiveTab("grapes")}
        >
          GrapesJS Settings
        </button>
        <button
          className={`flex-1 py-2 text-center ${activeTab === "custom" ? "bg-[#4170FF]" : "hover:bg-gray-700"}`}
          onClick={() => setActiveTab("custom")}
        >
          Custom Settings
        </button>
      </div>

      {/* Контент */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "grapes" ? (
          // GrapesJS трейты будут автоматически отображаться здесь
          <div>
            <div id="grapes-traits-panel" className="space-y-4">
              {/* GrapesJS автоматически заполнит этот контейнер */}
              <div className="text-gray-400 text-sm italic">
                Select element in canvas to see its properties...
              </div>
            </div>

            {/* Показываем какие трейты доступны */}
            {grapesTraits.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-700">
                <p className="text-sm text-gray-400 mb-2">
                  Available in GrapesJS:
                </p>
                <ul className="space-y-1">
                  {grapesTraits.map((trait, idx) => (
                    <li key={idx} className="text-xs text-gray-300">
                      • {trait.getName()}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ) : (
          // Ваши кастомные настройки
          <div className="space-y-6">
            {/* METADATA */}
            {Object.keys(element.metadata).length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-400 mb-3">
                  Metadata
                </h4>
                <div className="space-y-3">
                  {Object.entries(element.metadata).map(([key, val]) => (
                    <div key={key} className="space-y-1">
                      <label className="text-xs text-gray-400">{key}</label>
                      <RenderField
                        type={element.type}
                        keyProp={key}
                        value={val}
                        onChange={handleChangeMetadata}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VALUE */}
            {Object.keys(element.value).length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-400 mb-3">
                  Value
                </h4>
                <div className="space-y-3">
                  {Object.entries(element.value).map(([key, val]) => (
                    <div key={key} className="space-y-1">
                      <label className="text-xs text-gray-400">{key}</label>
                      <RenderField
                        type={element.type}
                        keyProp={key}
                        value={val}
                        onChange={handleChangeValue}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
