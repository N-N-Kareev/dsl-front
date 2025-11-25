"use client";

import React, { useEffect, useState } from "react";
import classNames from "classnames";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

import { store } from "@/src/store/store";
import { WidgetConfigurationSection } from "./WidgetConfigurationSection";
import { createSectionWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/createSectionWidgetTemplateDraftConfigurationsAction";
import { deleteSectionWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/deleteSectionWidgetTemplateDraftConfigurationsAction";
import { createTabWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/createTabWidgetTemplateDraftConfigurationsAction";
import { deleteTabWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/deleteTabWidgetTemplateDraftConfigurationsAction";
import { updateTabWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/updateTabWidgetTemplateDraftConfigurationsAction";
import { updateSectionWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/updateSectionWidgetTemplateDraftConfigurationsAction";
import { SectionDraft } from "@/src/store/counter/widgetDraftConfigurationsSlice";

interface ConfigurationSectionsSidebarProps {
  sections: SectionDraft[] | null;
  mode: "CENTER" | "RIGHT" | "SCRIPT_WIZARD";
  onClose?: () => void;
  type: "CONFIGURATION" | "BLOCK";
  isOpen?: boolean;
  targetSection: "CONFIGURATION" | "BLOCK";
  widgetTemplateDraftId: string;
  widgetTemplateMappingDraftId?: string;
}

interface SectionUIState {
  isExpanded: boolean;
  activeTabIndex: number;
  editingHeader: boolean;
  editingTabIndex: number | null;
  editingTabValue: string;
}

export const WidgetConfigurationSectionsComponent: React.FC<
  ConfigurationSectionsSidebarProps
> = ({
  sections,
  mode,
  onClose,
  type,
  isOpen,
  targetSection,
  widgetTemplateDraftId,
  widgetTemplateMappingDraftId,
}) => {
  const [sectionUIStates, setSectionUIStates] = useState<
    Record<string, SectionUIState>
  >({});

  useEffect(() => {
    if (!sections) return;
    const initialUI: Record<string, SectionUIState> = {};
    sections.forEach((section) => {
      initialUI[section.draftId] = {
        isExpanded: true,
        activeTabIndex: 0,
        editingHeader: false,
        editingTabIndex: null,
        editingTabValue: "",
      };
    });

    setSectionUIStates(initialUI);
  }, [sections]);

  const updateUI = (id: string, updates: Partial<SectionUIState>) => {
    setSectionUIStates((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...updates },
    }));
  };

  const addSection = () => {
    if (!widgetTemplateDraftId) return;
    store.dispatch(
      createSectionWidgetTemplateDraftConfigurationsAction(
        widgetTemplateDraftId,
        "UI",
        sections?.length ? sections.length + 1 : 1,
        "",
        2,
        2,
        widgetTemplateMappingDraftId ? widgetTemplateMappingDraftId : undefined,
      ),
    );
  };

  const deleteSection = (sectionId: string) => {
    if (!widgetTemplateDraftId) return;
    store.dispatch(
      deleteSectionWidgetTemplateDraftConfigurationsAction(
        widgetTemplateDraftId,
        sectionId,
      ),
    );
  };

  const addTab = (sectionId: string) => {
    if (!widgetTemplateDraftId) return;
    store.dispatch(
      createTabWidgetTemplateDraftConfigurationsAction(
        widgetTemplateDraftId,
        sectionId,
        "New Tab",
        1,
      ),
    );
  };

  const deleteTab = (tabId: string) => {
    if (!widgetTemplateDraftId) return;
    store.dispatch(
      deleteTabWidgetTemplateDraftConfigurationsAction(
        widgetTemplateDraftId,
        tabId,
      ),
    );
  };

  const renameTab = (tabId: string, tabIndex: number, newName: string) => {
    if (!widgetTemplateDraftId) return;
    store.dispatch(
      updateTabWidgetTemplateDraftConfigurationsAction(
        widgetTemplateDraftId,
        tabId,
        newName,
        tabIndex,
      ),
    );
  };

  const renameSection = (sectionId: string, newName: string) => {
    if (!widgetTemplateDraftId) return;
    store.dispatch(
      updateSectionWidgetTemplateDraftConfigurationsAction(
        widgetTemplateDraftId,
        sectionId,
        2,
        newName,
        2,
        2,
      ),
    );
  };

  if (!isOpen && type === "CONFIGURATION") return null;
  return (
    <div
      className="relative flex-1 overflow-hidden"
      style={{
        maxWidth: "100%",
        padding: "40px",
      }}
    >
      <div
        className={classNames(
          "text-white bg-[#2E2BA1] flex-col z-50 overflow-y-auto",
          mode === "RIGHT" && "w-[26vw] h-[94vh] border-l border-white/20",
          mode === "CENTER" &&
            "fixed top-1/2 left-1/2 w-[60vw] transform -translate-x-1/2 -translate-y-1/2 rounded-lg shadow-lg border border-white/20",
          mode === "SCRIPT_WIZARD" &&
            "w-full h-full overflow-y-auto rounded-lg",
        )}
        style={{
          borderColor: "#3D3AB8",
          minHeight: "738px",
          minWidth: "700px",
          maxWidth: "80vw",
          maxHeight: "65%",
          overflow: "auto",
          resize: mode === "SCRIPT_WIZARD" ? "vertical" : "both",
          scrollbarWidth: "none",
          padding: "0px 10px",
        }}
      >
        <div className="flex items-center justify-between h-45 px-4 py-4 sticky top-0 bg-[#2E2BA1] z-10">
          <h2 className="text-lg font-semibold">Configuration</h2>
          {type === "CONFIGURATION" && (
            <button onClick={onClose} className="text-white hover:opacity-70">
              <CloseIcon />
            </button>
          )}
        </div>

        {sections?.map((section) => {
          const ui = sectionUIStates[section.draftId];
          if (!ui) return null;

          return (
            <WidgetConfigurationSection
              key={section.draftId}
              section={section}
              ui={ui}
              updateUI={updateUI}
              renameTab={renameTab}
              renameSection={renameSection}
              deleteSection={deleteSection}
              deleteTab={deleteTab}
              addTab={addTab}
              targetSection={targetSection}
              widgetTemplateDraftId={widgetTemplateDraftId}
            />
          );
        })}

        <div className="mt-4 flex justify-end">
          <button
            className="text-white items-center bg-[#4170FF] px-1.5 py-1 rounded-ms hover:opacity-90"
            style={{ borderRadius: 3, margin: "10px" }}
            onClick={addSection}
          >
            <AddIcon fontSize="small" />
          </button>
        </div>
      </div>
    </div>
  );
};
