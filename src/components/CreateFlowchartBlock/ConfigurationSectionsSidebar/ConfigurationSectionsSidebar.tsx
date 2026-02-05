"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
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
import { useSearchParams } from "next/navigation";
import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { selectElement } from "@/src/store/slices/selectedElementSlice";
import {
  ConfigurationSection,
  SectionUIState,
} from "../../ScriptWizard/ScriptConfigComponent/ConfigurationSection";

interface DebugSidebarProps {
  scriptBlockDraftId?: string | null;
  sections: BlockSection[] | null;
  mode: "CENTER" | "RIGHT" | "SCRIPT_WIZARD";
  onClose?: () => void;
  type: "CONFIGURATION" | "BLOCK";
  isOpen?: boolean;
  targetSection: "CONFIGURATION" | "BLOCK";
}

export const ConfigurationSectionsSidebar: React.FC<DebugSidebarProps> = ({
  scriptBlockDraftId,
  sections,
  mode,
  onClose,
  type,
  isOpen,
  targetSection,
}) => {
  const sidebarRef = useRef<HTMLDivElement | null>(null);
  const [sectionUIStates, setSectionUIStates] = useState<
    Record<string, SectionUIState>
  >({});
  const blockMode = useSearchParams().get("block");
  const scrollContainerRef = React.useRef<HTMLDivElement | null>(null);
  const shouldScrollRef = React.useRef(false);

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
            autoHeight: 400,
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

    shouldScrollRef.current = true;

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

  useLayoutEffect(() => {
    if (!shouldScrollRef.current) return;
    const el = scrollContainerRef.current;
    if (!el) return;

    // небольшая задержка, чтобы DOM точно обновился
    const id = setTimeout(() => {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: "smooth",
      });
      shouldScrollRef.current = false;
    }, 50); // 50мс — обычно достаточно

    return () => clearTimeout(id);
  }, [sections]);

  useEffect(() => {
    if (blockMode === "create" || sections?.length === 0) {
      if (!scriptBlockDraftId) return;
      const nextIndex = getNextIndexForSections(sections);
      store.dispatch(
        createSectionDraftAction(
          scriptBlockDraftId,
          targetSection,
          nextIndex,
          "Home",
          2,
          2,
        ),
      );
    }
  }, []);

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
    updateUI(sectionId, { activeTabIndex: nextTabIndex });
  };

  const deleteSection = (sectionId: string) => {
    if (!scriptBlockDraftId) return;
    if (sections && sections.length <= 1) {
      store.dispatch(
        openSnackBarAction(
          SnackType.error,
          "Cannot delete the last section",
          true,
        ),
      );
      return;
    }
    store.dispatch(deleteSectionDraftAction(scriptBlockDraftId, sectionId));
    store.dispatch(selectElement(null));
  };

  const deleteTab = (tabId: string) => {
    if (!scriptBlockDraftId) return;

    // Находим секцию, где эта вкладка
    const section = sections?.find((s) =>
      s.tabs.some((t) => t.draftId === tabId),
    );
    if (!section) return;

    const ui = sectionUIStates[section.draftId];
    if (!ui) return;

    // Если вкладка одна — ничего не делаем
    if (section.tabs.length <= 1) {
      store.dispatch(
        openSnackBarAction(
          SnackType.error,
          "Cannot delete the last tab in a section",
          true,
        ),
      );
      return;
    }

    // Находим индекс удаляемой вкладки
    const tabIndex = section.tabs.findIndex((t) => t.draftId === tabId);
    if (tabIndex === -1) return;

    // Определяем новый активный индекс
    let newActiveIndex = ui.activeTabIndex;
    if (ui.activeTabIndex >= tabIndex) {
      newActiveIndex = Math.max(0, ui.activeTabIndex - 1);
    }

    // Сначала обновляем UI
    updateUI(section.draftId, { activeTabIndex: newActiveIndex });

    // Затем удаляем вкладку из стора
    store.dispatch(deleteTabDraftAction(scriptBlockDraftId, tabId));
    store.dispatch(selectElement(null));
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
    oldName: string,
    index?: number,
  ) => {
    if (!scriptBlockDraftId) return;
    const safeName = newName.trim() || "No name";
    store.dispatch(
      updateSectionDraftAction(
        scriptBlockDraftId,
        sectionId,
        index || 2,
        safeName,
        2,
        2,
        oldName,
      ),
    );
  };

  if (!isOpen) return null;

  return (
    <div
      ref={sidebarRef}
      className="flex flex-col h-full"
      style={{
        width: 400,
        maxHeight: "94vh",
        background: "#3D3AB8",
        border: "3px solid #3D3AB8",
        minHeight: 0,
      }}
    >
      <div className="flex items-center justify-between px-4 py-4 sticky top-0 bg-[#3D3AB8] z-10">
        <h2 className="text-lg font-semibold">Configuration</h2>
        {type === "CONFIGURATION" && (
          <button onClick={onClose} className="text-white hover:opacity-70">
            <CloseIcon />
          </button>
        )}
      </div>

      <div
        ref={scrollContainerRef}
        className="sections-container flex-1 overflow-y-auto min-h-0 no-scrollbar"
      >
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
      </div>

      <div className="mt-4 flex justify-end">
        <button
          className="text-white bg-[#4170FF] px-2 py-1 rounded hover:opacity-90"
          style={{ margin: 10 }}
          onClick={addSection}
        >
          <AddIcon fontSize="small" />
        </button>
      </div>
    </div>
  );
};
