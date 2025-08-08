"use client";

import React from "react";
import classNames from "classnames";
import { useDrop } from "react-dnd";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CloseIcon from "@mui/icons-material/Close";

import { BlockSection } from "@/src/store/counter/scriptBlockDraftSlice";
import { store } from "@/src/store/store";
import { createElementDraftAction } from "@/src/store/actions/ScriptBlockDraft/CreateElementDraftAction";

interface Props {
  section: BlockSection;
  ui: SectionUIState;
  scriptBlockDraftId: string;
  updateUI: (id: string, updates: Partial<SectionUIState>) => void;
  renameSection: (sectionId: string, newName: string) => void;
  renameTab: (tabId: string, tabIndex: number, newName: string) => void;
  deleteSection: (sectionId: string) => void;
  deleteTab: (sectionId: string, tabId: string) => void;
  addTab: (sectionId: string) => void;
}

export interface SectionUIState {
  isExpanded: boolean;
  activeTabIndex: number;
  editingHeader: boolean;
  editingTabIndex: number | null;
  editingTabValue: string;
}

export const ConfigurationSection: React.FC<Props> = ({
  section,
  ui,
  scriptBlockDraftId,
  updateUI,
  renameSection,
  renameTab,
  deleteSection,
  deleteTab,
  addTab,
}) => {
  const [{ isOver }, drop] = useDrop({
    accept: "ELEMENT",
    drop: (item: any) => {
      const activeTab = section.tabs[ui.activeTabIndex];
      if (!activeTab) return;

      const typeMap: Record<string, string> = {
        text: "TEXT",
        label: "LABEL",
        color: "COLOR",
        select: "SELECT",
        number: "NUMBER",
        range: "RANGE",
        checkbox: "CHECKBOX",
        toggle: "TOGGLE",
        file: "FILE",
      };

      const mappedType = typeMap[item.type];
      if (!mappedType) {
        console.warn("Unknown component type:", item.type);
        return;
      }

      console.log("!!!scriptBlockDraftId", scriptBlockDraftId);

      const payload = {
        scriptBlockDraftId,
        tabId: activeTab.draftId,
        element: {
          type: mappedType,
          metadata: {},
          name: item.id,
          x: 0,
          y: 0,
          width: 12,
          height: 1,
          value: {},
        },
      };

      store.dispatch(createElementDraftAction(payload));
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={(node) => {
        drop(node);
      }}
      key={section.draftId}
      className="flex mt-5 flex-col border"
      style={{
        borderColor: "#3D3AB8",
        backgroundColor: isOver ? "#4444aa60" : "#3D3AB82B",
      }}
    >
      <div
        className="flex justify-between items-center px-4 py-2 border-b"
        style={{ borderColor: "#3D3AB8" }}
      >
        {ui.editingHeader ? (
          <input
            autoFocus
            value={ui.editingTabValue}
            onChange={(e) =>
              updateUI(section.draftId, {
                editingTabValue: e.target.value,
              })
            }
            onBlur={() => {
              renameSection(section.draftId, ui.editingTabValue);
              updateUI(section.draftId, { editingHeader: false });
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                renameSection(section.draftId, ui.editingTabValue);
                updateUI(section.draftId, { editingHeader: false });
              }
            }}
            className="bg-transparent border-b border-white outline-none text-white font-medium"
          />
        ) : (
          <span
            className="font-medium text-white cursor-pointer"
            onDoubleClick={() =>
              updateUI(section.draftId, {
                editingHeader: true,
                editingTabValue: section.name,
              })
            }
          >
            {section.name || "Без имени"}
          </span>
        )}

        <button
          onClick={() =>
            updateUI(section.draftId, { isExpanded: !ui.isExpanded })
          }
        >
          {ui.isExpanded ? (
            <KeyboardArrowUpIcon className="text-white" fontSize="small" />
          ) : (
            <KeyboardArrowDownIcon className="text-white" fontSize="small" />
          )}
        </button>
      </div>

      {ui.isExpanded && (
        <>
          <div className="flex items-center gap-1 mt-2 px-4 overflow-x-auto scrollbar-none">
            {section.tabs.map((tab, i) =>
              ui.editingTabIndex === i ? (
                <input
                  key={tab.draftId}
                  autoFocus
                  value={ui.editingTabValue}
                  className="bg-[#5D5AE0] text-white px-2 py-1 text-sm rounded"
                  onChange={(e) =>
                    updateUI(section.draftId, {
                      editingTabValue: e.target.value,
                    })
                  }
                  onBlur={() => {
                    renameTab(tab.draftId, i, ui.editingTabValue);
                    updateUI(section.draftId, {
                      editingTabIndex: null,
                      editingTabValue: "",
                    });
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      renameTab(tab.draftId, i, ui.editingTabValue);
                      updateUI(section.draftId, {
                        editingTabIndex: null,
                        editingTabValue: "",
                      });
                    }
                  }}
                />
              ) : (
                <div
                  key={tab.draftId}
                  className={classNames(
                    "flex items-center gap-1 px-3 py-1 cursor-pointer text-sm whitespace-nowrap mb-0 rounded-t-md",
                    ui.activeTabIndex === i
                      ? "bg-[#5D5AE0] text-white"
                      : "bg-transparent text-white",
                  )}
                  onClick={() =>
                    updateUI(section.draftId, { activeTabIndex: i })
                  }
                  onDoubleClick={() =>
                    updateUI(section.draftId, {
                      editingTabIndex: i,
                      editingTabValue: tab.name,
                    })
                  }
                >
                  <span>{tab.name || "Без имени"}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteTab(section.draftId, tab.draftId);
                    }}
                  >
                    <CloseIcon fontSize="small" />
                  </button>
                </div>
              ),
            )}

            <button
              onClick={() => addTab(section.draftId)}
              className="text-white text-sm px-2"
            >
              + Tab
            </button>
          </div>

          <div
            className="overflow-hidden mt-2 p-4 resize"
            style={{
              resize: "vertical",
              borderColor: "#3D3AB8",
              borderTopWidth: "1px",
              backgroundColor: "#3D3AB82B",
              minHeight: "100px",
              maxHeight: "70vh",
              position: "relative",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <p>
              Content for{" "}
              <strong>{section.tabs[ui.activeTabIndex]?.name || "Tab"}</strong>
            </p>

            <div
              className="mt-4 flex justify-end"
              style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
              }}
            >
              <button
                className="w-8 h-8 flex items-center justify-center text-white bg-[#4170FF] rounded hover:opacity-90"
                title="Remove section"
                style={{ backgroundColor: "#563dff" }}
                onClick={() => deleteSection(section.draftId)}
              >
                <CloseIcon className="text-white" fontSize="small" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
