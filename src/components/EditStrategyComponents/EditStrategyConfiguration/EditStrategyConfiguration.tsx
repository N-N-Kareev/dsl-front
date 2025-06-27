import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React, { useEffect, useState } from "react";
import classNames from "classnames";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { store } from "@/src/store/store";
import { createSectionDraftAction } from "@/src/store/actions/ScriptBlockDraft/createSectionDraftAction";
import { deleteSectionDraftAction } from "@/src/store/actions/ScriptBlockDraft/deleteSectionDraftAction";
import { createTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/createTabDraftAction";
import { updateTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateTabDraftAction";
import { updateSectionDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateSectionDraftAction";

interface TabDTO {
  id: string;
  index: number;
  name: string;
  elements: any[];
}

interface ConfigurationSectionDTO {
  id: string;
  type: string;
  index: number;
  name: string;
  columns: number;
  rows: number;
  tabs: TabDTO[];
}

type SectionUIState = {
  isExpanded: boolean;
  activeTabIndex: number;
  editingHeader: boolean;
  editingTabIndex: number | null;
  editingTabValue: string;
};

const EditStrategyConfiguration = () => {
  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft,
  );
  const [sectionUIStates, setSectionUIStates] = useState<
    Record<string, SectionUIState>
  >({});

  useEffect(() => {
    const initialUI: Record<string, SectionUIState> = {};
    if (scriptBlockDraft?.blockSections) {
      scriptBlockDraft?.blockSections.forEach((s) => {
        initialUI[s.draftId] = initialUI[s.draftId] || {
          isExpanded: true,
          activeTabIndex: 0,
          editingHeader: false,
          editingTabIndex: null,
          editingTabValue: "",
        };
      });
    }
    setSectionUIStates(initialUI);
  }, [scriptBlockDraft?.blockSections]);

  const updateUI = (id: string, updates: Partial<SectionUIState>) => {
    setSectionUIStates((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...updates },
    }));
  };

  const [updateUITab, setUpdateUITab] = useState<string>("");

  const addSection = () => {
    store.dispatch(
      createSectionDraftAction(
        String(scriptBlockDraft?.draftId),
        "BLOCK",
        1,
        "",
        2,
        2,
      ),
    );
  };

  const deleteSection = (sectionId: string) => {
    store.dispatch(
      deleteSectionDraftAction(String(scriptBlockDraft?.draftId), sectionId),
    );
  };

  const addTab = (sectionId: string) => {
    store.dispatch(
      createTabDraftAction(String(scriptBlockDraft?.draftId), sectionId, "", 1),
    );
  };

  const deleteTab = (sectionId: string, tabIndex: number) => {};

  const renameTab = (tabId: string, tabIndex: number, newName: string) => {
    store.dispatch(
      updateTabDraftAction(
        String(scriptBlockDraft?.draftId),
        tabId,
        newName,
        tabIndex,
      ),
    );
  };

  const renameSection = (sectionId: string, newName: string) => {
    store.dispatch(
      updateSectionDraftAction(
        String(scriptBlockDraft?.draftId),
        sectionId,
        2,
        newName,
        2,
        2,
      ),
    );
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "start",
        gap: "24px",
        width: "100%",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "start",
          gap: "13px",
          width: "100%",
        }}
      >
        <TypographyMontserrat500 fontSize="14px">
          Add Configuration
        </TypographyMontserrat500>
        <div
          className={classNames(
            "text-white bg-[#2E2BA1] flex-col overflow-y-auto",
            "rounded-lg shadow-lg border border-white/20",
            "p-4",
          )}
          style={{
            background: "#2E2BA1",
            borderColor: "#3D3AB8",
            minHeight: "200px",
            maxHeight: "90vh",
            height: "auto",
            width: "100%",
            overflow: "auto",
          }}
        >
          {scriptBlockDraft?.blockSections.map((section) => {
            const ui = sectionUIStates[section.draftId];
            if (!ui) return null;

            return (
              <div
                key={section.draftId}
                className="flex mt-5 flex-col border"
                style={{ borderColor: "#3D3AB8", backgroundColor: "#3D3AB82B" }}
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
                      {section.name ? section.name : "Без имени"}
                    </span>
                  )}

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        updateUI(section.draftId, {
                          isExpanded: !ui.isExpanded,
                        })
                      }
                    >
                      {ui.isExpanded ? (
                        <KeyboardArrowUpIcon
                          className="text-white"
                          fontSize="small"
                        />
                      ) : (
                        <KeyboardArrowDownIcon
                          className="text-white"
                          fontSize="small"
                        />
                      )}
                    </button>
                  </div>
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
                            onChange={(e) => setUpdateUITab(e.target.value)}
                            onBlur={() => {
                              renameTab(tab.draftId, i, updateUITab);
                              setUpdateUITab("");
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                renameTab(tab.draftId, i, updateUITab);
                                setUpdateUITab("");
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
                            <span>{tab.name ?? "Без имени"}</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteTab(section.draftId, i);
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
                        <strong>
                          {section.tabs[ui.activeTabIndex]?.name || "Tab"}
                        </strong>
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
      </Box>
    </Box>
  );
};

export default EditStrategyConfiguration;
