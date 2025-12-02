"use client";

import React from "react";
import classNames from "classnames";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import CloseIcon from "@mui/icons-material/Close";

import "grapesjs/dist/css/grapes.min.css";

import { WidgetTabEditor } from "./WidgetTabEditor";
import { SectionDraft } from "@/src/store/counter/widgetDraftConfigurationsSlice";

interface Props {
  section: SectionDraft;
  ui: SectionUIState;
  updateUI: (id: string, updates: Partial<SectionUIState>) => void;
  renameSection: (sectionId: string, newName: string) => void;
  renameTab: (tabId: string, tabIndex: number, newName: string) => void;
  deleteSection: (sectionId: string) => void;
  deleteTab: (sectionId: string, tabId: string) => void;
  addTab: (sectionId: string) => void;
  targetSection: "CONFIGURATION" | "BLOCK";
  widgetTemplateDraftId: string;
}

export interface SectionUIState {
  isExpanded: boolean;
  activeTabIndex: number;
  editingHeader: boolean;
  editingTabIndex: number | null;
  editingTabValue: string;
}

export const WidgetConfigurationSection: React.FC<Props> = ({
  section,
  ui,
  updateUI,
  renameSection,
  renameTab,
  deleteSection,
  deleteTab,
  addTab,
  targetSection,
  widgetTemplateDraftId,
}) => {
  return (
    <div
      key={section.draftId}
      className="flex mt-5 flex-col border"
      style={{
        borderColor: "#3D3AB8",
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
          <div
            className="overflow-hidden mt-2 p-4 resize"
            style={{
              resize: "vertical",
              borderColor: "#3D3AB8",
              borderTopWidth: "1px",
              position: "relative",
              display: "flex",
              flexDirection: "column",
              padding: "0px",
            }}
          >
            <WidgetTabEditor
              sectionId={section.draftId}
              tabId={section.tabs[ui.activeTabIndex]?.draftId}
              targetSection={targetSection}
              widgetTemplateDraftId={widgetTemplateDraftId}
            />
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
                style={{
                  backgroundColor: "#563dff",
                  zIndex: 10,
                  margin: "10px",
                }}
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
