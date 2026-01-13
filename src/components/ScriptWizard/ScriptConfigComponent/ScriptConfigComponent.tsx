"use client";

import React, { useEffect, useState } from "react";
import classNames from "classnames";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

import { BlockSection } from "@/src/store/counter/scriptBlockDraftSlice";
import { store } from "@/src/store/store";
import { createSectionDraftAction } from "@/src/store/actions/ScriptBlockDraft/createSectionDraftAction";
import { deleteSectionDraftAction } from "@/src/store/actions/ScriptBlockDraft/deleteSectionDraftAction";
import { createTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/createTabDraftAction";
import { updateTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateTabDraftAction";
import { updateSectionDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateSectionDraftAction";
import { deleteTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/deleteTabDraftAction";
import { ConfigurationSection } from "./ConfigurationSection";

interface ConfigurationSectionsSidebarProps {
  scriptBlockDraftId?: string | null;
  sections: BlockSection[] | null;
  mode: "CENTER" | "RIGHT" | "SCRIPT_WIZARD";
  onClose?: () => void;
  type: "CONFIGURATION" | "BLOCK";
  isOpen?: boolean;
  targetSection: "CONFIGURATION" | "BLOCK";
}

interface SectionUIState {
  isExpanded: boolean;
  activeTabIndex: number;
  editingHeader: boolean;
  editingTabIndex: number | null;
  editingTabValue: string;
}

export const ConfigurationSectionsComponent: React.FC<
  ConfigurationSectionsSidebarProps
> = ({
  scriptBlockDraftId,
  sections,
  mode,
  onClose,
  type,
  isOpen,
  targetSection,
}) => {
  const [sectionUIStates, setSectionUIStates] = useState<
    Record<string, SectionUIState>
  >({});

  useEffect(() => {
    if (!sections) return;

    setSectionUIStates((prev) => {
      const updated = { ...prev };

      sections.forEach((section) => {
        if (!updated[section.draftId]) {
          updated[section.draftId] = {
            isExpanded: true,
            activeTabIndex: 0,
            editingHeader: false,
            editingTabIndex: null,
            editingTabValue: "",
          };
        }
      });

      return updated;
    });
  }, [sections]);

  const updateUI = (id: string, updates: Partial<SectionUIState>) => {
    setSectionUIStates((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...updates },
    }));
  };

  const getNumeric = (val: any) =>
    typeof val === "number" && !isNaN(val) ? val : 0;

  const getNextIndexForSections = (sections?: BlockSection[] | null) => {
    if (!sections || sections.length === 0) return 1;
    const max = Math.max(
      ...sections.map((s) =>
        getNumeric((s as any).index ?? (s as any).order ?? (s as any).position),
      ),
    );
    return max + 1;
  };

  const getNextIndexForTabs = (
    sections: BlockSection[] | null | undefined,
    sectionId: string,
  ) => {
    const section = sections?.find((s) => s.draftId === sectionId);
    if (!section || !section.tabs || section.tabs.length === 0) return 1;
    const max = Math.max(
      ...section.tabs.map((t) =>
        getNumeric((t as any).index ?? (t as any).order ?? (t as any).position),
      ),
    );
    return max + 1;
  };

  const addSection = () => {
    if (!scriptBlockDraftId) return;
    const nextIndex = getNextIndexForSections(sections);
    store.dispatch(
      createSectionDraftAction(
        scriptBlockDraftId,
        targetSection,
        nextIndex,
        "",
        2,
        2,
      ),
    );
  };

  const addTab = (sectionId: string) => {
    if (!scriptBlockDraftId) return;
    const nextTabIndex = getNextIndexForTabs(sections, sectionId);
    store.dispatch(
      createTabDraftAction(
        scriptBlockDraftId,
        sectionId,
        "New Tab",
        nextTabIndex,
      ),
    );
  };

  // const addSection = () => {
  //   if (!scriptBlockDraftId) return;
  //   store.dispatch(
  //     createSectionDraftAction(
  //       scriptBlockDraftId,
  //       targetSection,
  //       sections?.length ? sections.length + 1 : 1,
  //       "",
  //       2,
  //       2,
  //     ),
  //   );
  // };

  const deleteSection = (sectionId: string) => {
    if (!scriptBlockDraftId) return;
    store.dispatch(deleteSectionDraftAction(scriptBlockDraftId, sectionId));
  };

  // const addTab = (sectionId: string) => {
  //   if (!scriptBlockDraftId) return;
  //   store.dispatch(
  //     createTabDraftAction(scriptBlockDraftId, sectionId, "New Tab", 1),
  //   );
  // };

  const deleteTab = (tabId: string) => {
    if (!scriptBlockDraftId) return;
    store.dispatch(deleteTabDraftAction(scriptBlockDraftId, tabId));
  };

  const renameTab = (
    tabId: string,
    tabIndex: number,
    newName: string,
    oldName: string,
  ) => {
    if (!scriptBlockDraftId) return;
    const safeName = newName.trim() || "No name";
    store.dispatch(
      updateTabDraftAction(
        scriptBlockDraftId,
        tabId,
        safeName,
        oldName,
        tabIndex,
      ),
    );
  };

  const renameSection = (
    sectionId: string,
    newName: string,
    index?: number,
  ) => {
    if (!scriptBlockDraftId) return;
    store.dispatch(
      updateSectionDraftAction(
        scriptBlockDraftId,
        sectionId,
        index || 2,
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
          minHeight: "200px",
          maxWidth: "100%",
          maxHeight: "95%",
          overflow: "auto",
          resize: mode === "SCRIPT_WIZARD" ? "vertical" : "both",
          scrollbarWidth: "none",
          padding: "0px ",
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
            <ConfigurationSection
              key={section.draftId}
              section={section}
              ui={ui}
              scriptBlockDraftId={scriptBlockDraftId!}
              updateUI={updateUI}
              renameTab={renameTab}
              renameSection={renameSection}
              deleteSection={deleteSection}
              deleteTab={deleteTab}
              addTab={addTab}
              targetSection={targetSection}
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
