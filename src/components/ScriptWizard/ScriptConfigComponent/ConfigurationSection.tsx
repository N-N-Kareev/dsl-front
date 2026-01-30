"use client";

import React from "react";
import classNames from "classnames";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";

import "grapesjs/dist/css/grapes.min.css";

import { BlockSection } from "@/src/store/counter/scriptBlockDraftSlice";
import { TabEditor } from "../TabEditor/TabEditor";

export interface SectionUIState {
  isExpanded: boolean;
  activeTabIndex: number;
  editingHeader: boolean;
  editingTabIndex: number | null;
  editingTabValue: string;
  autoHeight?: number;
}

interface Props {
  section: BlockSection;
  ui: SectionUIState;
  scriptBlockDraftId: string;
  updateUI: (id: string, updates: Partial<SectionUIState>) => void;
  renameSection: (
    sectionId: string,
    newName: string,
    oldName: string,
    index?: number,
  ) => void;
  renameTab: (
    tabId: string,
    tabIndex: number,
    newName: string,
    oldName: string,
  ) => void;
  deleteSection: (sectionId: string) => void;
  deleteTab: (tabId: string) => void;
  addTab: (sectionId: string) => void;
  targetSection: "CONFIGURATION" | "BLOCK";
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
  targetSection,
}) => {
  React.useEffect(() => {
    const tab = section.tabs[ui.activeTabIndex];

    if (!tab || !tab.elements?.length) {
      if (ui.autoHeight !== 400) {
        updateUI(section.draftId, { autoHeight: 400 });
      }
      return;
    }

    const bottoms = tab.elements.map((el) => el.y + el.height * 50);
    const maxBottom = Math.max(...bottoms);
    const needed = Math.min(800, Math.max(400, maxBottom + 40));

    if (ui.autoHeight !== needed) {
      updateUI(section.draftId, { autoHeight: needed });
    }
  }, [section.tabs, ui.activeTabIndex]);

  return (
    <div
      className="flex mt-5 flex-col border"
      style={{ borderColor: "#3D3AB8", position: "relative" }}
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
              updateUI(section.draftId, { editingTabValue: e.target.value })
            }
            onBlur={() => {
              renameSection(
                section.draftId,
                ui.editingTabValue,
                section.name,
                section.index,
              );
              updateUI(section.draftId, { editingHeader: false });
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                renameSection(
                  section.draftId,
                  ui.editingTabValue,
                  section.name,
                  section.index,
                );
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
            {section.name || "No name"}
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

      {/* {ui.isExpanded && ( */}
      <div
        style={{
          display: ui.isExpanded ? "block" : "none",
        }}
      >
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
                  renameTab(tab.draftId, i, ui.editingTabValue, tab.name);
                  updateUI(section.draftId, {
                    editingTabIndex: null,
                    editingTabValue: "",
                  });
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    renameTab(tab.draftId, i, ui.editingTabValue, tab.name);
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
                  "flex items-center gap-1 px-3 py-1 cursor-pointer text-sm whitespace-nowrap rounded-t-md",
                  ui.activeTabIndex === i
                    ? "bg-[#5D5AE0] text-white"
                    : "bg-transparent text-white",
                )}
                onClick={() => updateUI(section.draftId, { activeTabIndex: i })}
                onDoubleClick={() =>
                  updateUI(section.draftId, {
                    editingTabIndex: i,
                    editingTabValue: tab.name,
                  })
                }
              >
                <span>{tab.name || "No name"}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteTab(tab.draftId);
                  }}
                >
                  <CloseIcon fontSize="small" />
                </button>
              </div>
            ),
          )}

          <button
            onClick={() => addTab(section.draftId)}
            className="text-white text-sm px-2 h-7 w-7 rounded-md bg-[#4170FF] hover:opacity-90 flex items-center justify-center"
          >
            <AddIcon fontSize="small" />
          </button>
        </div>

        <div
          className="overflow-hidden mt-2 resize"
          style={{
            height: ui.autoHeight ?? 400,
            maxHeight: 700,
            minHeight: 400,
            borderColor: "#3D3AB8",
            borderTopWidth: "1px",
            position: "relative",
            display: "flex",
            flexDirection: "column",
            padding: 0,
            resize: "vertical",
          }}
          onMouseUp={(e) => {
            const h = (e.currentTarget as HTMLDivElement).offsetHeight;
            updateUI(section.draftId, { autoHeight: h });
          }}
        >
          {/* ✅ КРИТИЧЕСКИ ВАЖНО: Рендерим ВСЕ табы, но показываем только активный */}
          {section.tabs.map((tab, index) => (
            <div
              key={tab.draftId} // ✅ Стабильный key на основе tabId
              style={{
                display: ui.activeTabIndex === index ? "flex" : "none",
                flexDirection: "column",
                flexGrow: 1,
                height: "100%",
                width: "100%",
              }}
            >
              <TabEditor
                sectionId={section.draftId}
                scriptBlockDraftId={scriptBlockDraftId}
                tabId={tab.draftId}
                targetSection={targetSection}
              />
            </div>
          ))}

          <div
            style={{
              position: "absolute",
              bottom: 10,
              right: 10,
              zIndex: 50,
            }}
          >
            <button
              className="w-8 h-8 flex items-center justify-center text-white bg-[#563dff] rounded hover:opacity-90"
              title="Remove section"
              onClick={() => deleteSection(section.draftId)}
            >
              <CloseIcon className="text-white" fontSize="small" />
            </button>
          </div>
        </div>
      </div>
      {/* )} */}
    </div>
  );
};
