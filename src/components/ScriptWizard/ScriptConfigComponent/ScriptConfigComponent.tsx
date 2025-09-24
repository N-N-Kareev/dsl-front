"use client";

import React, { useEffect, useState } from "react";
import classNames from "classnames";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import { useDrop } from "react-dnd";

import { BlockSection } from "@/src/store/counter/scriptBlockDraftSlice";
import { store } from "@/src/store/store";
import { createSectionDraftAction } from "@/src/store/actions/ScriptBlockDraft/createSectionDraftAction";
import { deleteSectionDraftAction } from "@/src/store/actions/ScriptBlockDraft/deleteSectionDraftAction";
import { createTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/createTabDraftAction";
import { updateTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateTabDraftAction";
import { updateSectionDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateSectionDraftAction";
import { deleteTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/deleteTabDraftAction";
import { createElementDraftAction } from "@/src/store/actions/ScriptBlockDraft/CreateElementDraftAction";
import { ConfigurationSection } from "./ConfigurationSection";

interface TabDTO {
  id: string;
  index: number;
  name: string;
  elements: any[];
}

interface ConfigurationSectionsSidebarProps {
  scriptBlockDraftId?: string | null;
  sections: BlockSection[] | null;
  mode: "CENTER" | "RIGHT";
  onClose?: () => void;
  type: "BLOCK" | "CONFIGURATION";
  isOpen?: boolean;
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
> = ({ scriptBlockDraftId, sections, mode, onClose, type, isOpen }) => {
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

  const isSidebar = mode === "RIGHT";

  const updateUI = (id: string, updates: Partial<SectionUIState>) => {
    setSectionUIStates((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...updates },
    }));
  };

  const addSection = () => {
    if (!scriptBlockDraftId) return;
    store.dispatch(
      createSectionDraftAction(
        scriptBlockDraftId,
        type,
        sections?.length ? sections.length + 1 : 1,
        "",
        2,
        2,
      ),
    );
  };

  const deleteSection = (sectionId: string) => {
    if (!scriptBlockDraftId) return;
    store.dispatch(deleteSectionDraftAction(scriptBlockDraftId, sectionId));
  };

  const addTab = (sectionId: string) => {
    if (!scriptBlockDraftId) return;
    store.dispatch(
      createTabDraftAction(scriptBlockDraftId, sectionId, "New Tab", 1),
    );
  };

  const deleteTab = (sectionId: string, tabId: string) => {
    if (!scriptBlockDraftId) return;
    store.dispatch(deleteTabDraftAction(scriptBlockDraftId, tabId));
  };

  const renameTab = (tabId: string, tabIndex: number, newName: string) => {
    if (!scriptBlockDraftId) return;
    store.dispatch(
      updateTabDraftAction(scriptBlockDraftId, tabId, newName, tabIndex),
    );
  };

  const renameSection = (sectionId: string, newName: string) => {
    if (!scriptBlockDraftId) return;
    store.dispatch(
      updateSectionDraftAction(scriptBlockDraftId, sectionId, 2, newName, 2, 2),
    );
  };

  if (!isOpen && type === "CONFIGURATION") return null;
  return (
    <div
      className={classNames(
        "text-white bg-[#2E2BA1] flex-col z-50 overflow-y-auto resize",
        isSidebar
          ? "w-[26vw] h-[94vh] border-l border-white/20"
          : "fixed top-1/2 left-1/2 w-[60vw] transform -translate-x-1/2 -translate-y-1/2 rounded-lg shadow-lg border border-white/20",
        isSidebar ? "" : "p-4",
      )}
      style={{
        borderColor: "#3D3AB8",
        minHeight: isSidebar ? "300px" : "200px",
        maxHeight: isSidebar ? "94vh" : "90vh",
        height: isSidebar ? "94vh" : "auto",
        resize: "vertical",
        overflow: "auto",
      }}
    >
      <div className="flex items-center justify-between px-4 py-2">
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
            type={type}
          />
        );
      })}

      <div className="mt-4 flex justify-end">
        <button
          className="text-white items-center bg-[#4170FF] px-1.5 py-1 rounded-ms hover:opacity-90"
          style={{ borderRadius: 3 }}
          onClick={addSection}
        >
          <AddIcon fontSize="small" />
        </button>
      </div>
    </div>
  );
};
