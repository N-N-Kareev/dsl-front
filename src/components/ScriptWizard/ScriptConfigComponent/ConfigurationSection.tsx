"use client";

import React from "react";
import classNames from "classnames";
import { useDrop } from "react-dnd";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CloseIcon from "@mui/icons-material/Close";

import {
  BlockSection,
  TabElement,
} from "@/src/store/counter/scriptBlockDraftSlice";
import { store } from "@/src/store/store";
import { createElementDraftAction } from "@/src/store/actions/ScriptBlockDraft/CreateElementDraftAction";
import {
  ComponentDragType,
  CreateElementDraftDTO,
  typeMap,
} from "../config/componentTypes";
import { buildDefaultElementDraft } from "../config/elementDefaults";
import { DraggableElement } from "../Element/Element";
import { updateElementTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateElementTabDraftAction";
import { it } from "node:test";
import { ComponentConfig } from "@/app/(create-script-wizard)/data/elements";
import { AnyGrapeComponent } from "@/src/store/slices/grapeComponents.clice";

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
    drop: (item: TabElement | AnyGrapeComponent, monitor) => {
      const offset = monitor.getClientOffset();
      if (!offset) return;

      const dropTarget = document.getElementById(`section-${section.draftId}`);
      if (!dropTarget) return;

      const rect = dropTarget.getBoundingClientRect();
      const x = offset.x - rect.left;
      const y = offset.y - rect.top;

      if (!("styleConfig" in item) && "draftId" in item) {
        // существующий элемент — обновляем его позицию
        store.dispatch(
          updateElementTabDraftAction(
            scriptBlockDraftId,
            item.draftId,
            x,
            y,
            undefined,
            item.name,
            item.width,
            item.height,
            item.metadata,
            item.value,
          ),
        );
      } else {
        // новый элемент — создаём
        const element = buildDefaultElementDraft(
          typeMap[item.type as keyof typeof typeMap],
          item.label || "No name",
        );
        element.x = x;
        element.y = y;

        store.dispatch(
          createElementDraftAction({
            scriptBlockDraftId,
            tabId: section.tabs[ui.activeTabIndex].draftId,
            element,
          }),
        );
      }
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
                  <span>{tab.name || "No name"}</span>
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
            <div
              id={`section-${section.draftId}`}
              ref={(node) => {
                if (node) drop(node);
              }}
              className="relative flex-grow overflow-auto"
              style={{
                minHeight: "200px",
                border: "1px dashed #3D3AB8",
                backgroundColor: isOver ? "#4444aa60" : "#3D3AB82B",
              }}
            >
              {section.tabs[ui.activeTabIndex]?.elements.length ? (
                section.tabs[ui.activeTabIndex]?.elements.map((el) => (
                  <DraggableElement
                    key={el.draftId}
                    id={el.draftId}
                    type={el.type as string}
                    x={el.x || 20}
                    y={el.y || 20}
                    element={el as CreateElementDraftDTO}
                  />
                ))
              ) : (
                <p className="text-white/70">No content</p>
              )}
            </div>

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
