"use client";

import React, { useEffect, useState } from "react";
import classNames from "classnames";
import AddIcon from "@mui/icons-material/Add";

import { store } from "@/src/store/store";
import { WidgetConfigurationSection } from "./WidgetConfigurationSection";
import { createSectionWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/createSectionWidgetTemplateDraftConfigurationsAction";
import { deleteSectionWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/deleteSectionWidgetTemplateDraftConfigurationsAction";
import { updateSectionWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/updateSectionWidgetTemplateDraftConfigurationsAction";
import { SectionDraft } from "@/src/store/counter/widgetDraftConfigurationsSlice";

interface ConfigurationSectionsSidebarProps {
  sections: SectionDraft[] | null;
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

  useEffect(() => {
    if (sections && sections.length < 1) {
      addSection();
    }
  }, [sections]);

  const addSection = () => {
    if (!widgetTemplateDraftId) return;
    if (widgetTemplateMappingDraftId) {
      store.dispatch(
        createSectionWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraftId,
          "MAPPING",
          sections?.length ? sections.length + 1 : 1,
          "",
          2,
          2,
          widgetTemplateMappingDraftId,
        ),
      );
    } else {
      store.dispatch(
        createSectionWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraftId,
          "UI",
          sections?.length ? sections.length + 1 : 1,
          "",
          2,
          2,
        ),
      );
    }
  };

  const updateUI = (id: string, updates: Partial<SectionUIState>) => {
    setSectionUIStates((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...updates },
    }));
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

  //if (!isOpen && type === "CONFIGURATION") return null;
  return (
    <div
      className="relative flex-1 overflow-hidden"
      style={{
        maxWidth: "50vw",
        maxHeight: "40vh",
      }}
    >
      <div
        className={classNames(
          "text-white bg-[#2E2BA1] flex-col z-50 overflow-y-auto",

          "fixed top-1/2 left-1/2 w-[60vw] transform -translate-x-1/2 -translate-y-1/2 shadow-lg ",
        )}
        style={{
          borderColor: "#3c3ab859",
          height: "500px",
          width: "500px",
          maxWidth: "80vw",
          maxHeight: "65vh",
          overflow: "auto",
          scrollbarWidth: "none",
          padding: "0px 30px",
          borderBottomLeftRadius: "7px",
          borderBottomRightRadius: "7px",
        }}
      >
        {sections?.map((section) => {
          const ui = sectionUIStates[section.draftId];
          if (!ui) return null;

          return (
            <WidgetConfigurationSection
              key={section.draftId}
              section={section}
              ui={ui}
              updateUI={updateUI}
              renameSection={renameSection}
              deleteSection={deleteSection}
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
