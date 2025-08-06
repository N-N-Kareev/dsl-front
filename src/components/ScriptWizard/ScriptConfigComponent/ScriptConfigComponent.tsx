import React, { useEffect, useState } from "react";
import classNames from "classnames";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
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

interface ConfigurationSectionsSidebarProps {
  scriptBlockDraftId?: string | null;
  // isOpen: boolean;
  // mode: "CENTER" | "RIGHT";
  // onClose: () => void;
  configurationSections: BlockSection[] | null;
  onUpdateConfigurationSections: (updated: BlockSection[]) => void;
}

export const ConfigurationSectionsComponent: React.FC<
  ConfigurationSectionsSidebarProps
> = ({
  scriptBlockDraftId,
  // isOpen,
  // mode,
  // onClose,
  configurationSections,
  onUpdateConfigurationSections,
}) => {
  const [sectionUIStates, setSectionUIStates] = useState<
    Record<string, SectionUIState>
  >({});

  useEffect(() => {
    const initialUI: Record<string, SectionUIState> = {};
    if (configurationSections) {
      configurationSections.forEach((s) => {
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
  }, [configurationSections]);

  // const isSidebar = mode === "RIGHT";

  const updateUI = (id: string, updates: Partial<SectionUIState>) => {
    setSectionUIStates((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...updates },
    }));
  };

  const [updateUITab, setUpdateUITab] = useState<string>("");

  const createNewTab = (): TabDTO => ({
    id: crypto.randomUUID(),
    index: 0,
    name: "New Tab",
    elements: [],
  });

  const createNewSection = (): ConfigurationSectionDTO => ({
    id: crypto.randomUUID(),
    type: "BLOCK",
    index: configurationSections?.length || 0,
    name: `Section ${configurationSections?.length || 0 + 1}`,
    columns: 2,
    rows: 2,
    tabs: [createNewTab()],
  });

  const addSection = () => {
    // const newSection = createNewSection();
    // onUpdateConfigurationSections([...configurationSections, newSection]);
    // setSectionUIStates((prev) => ({
    //   ...prev,
    //   [newSection.id]: {
    //     isExpanded: true,
    //     activeTabIndex: 0,
    //     editingHeader: false,
    //     editingTabIndex: null,
    //     editingTabValue: "",
    //   },
    // }));
    if (!scriptBlockDraftId) return;
    store.dispatch(
      createSectionDraftAction(scriptBlockDraftId, "BLOCK", 1, "", 2, 2),
    );
  };

  const deleteSection = (sectionId: string) => {
    // onUpdateConfigurationSections(
    //   configurationSections.filter((s) => s.draftId !== sectionId),
    // );
    // setSectionUIStates((prev) => {
    //   const copy = { ...prev };
    //   delete copy[sectionId];
    //   return copy;
    // });
    if (!scriptBlockDraftId) return;
    store.dispatch(deleteSectionDraftAction(scriptBlockDraftId, sectionId));
  };

  const addTab = (sectionId: string) => {
    // const section = configurationSections.find((s) => s.draftId === sectionId);
    // if (!section) return;
    // const updated = configurationSections.map((s) =>
    //   s.draftId === sectionId
    //     ? {
    //         ...s,
    //         tabs: [
    //           ...s.tabs,
    //           {
    //             ...createNewTab(),
    //             index: s.tabs.length,
    //             name: `Tab ${s.tabs.length + 1}`,
    //           },
    //         ],
    //       }
    //     : s,
    // );
    // onUpdateConfigurationSections(updated);
    // updateUI(sectionId, {
    //   activeTabIndex: section.tabs.length,
    // });
    if (!scriptBlockDraftId) return;
    store.dispatch(
      createTabDraftAction(scriptBlockDraftId, sectionId, "New Tab", 1),
    );
  };

  const deleteTab = (sectionId: string, tabId: string) => {
    // if (!configurationSections) return;
    // onUpdateConfigurationSections(
    //   configurationSections.map((section) => {
    //     if (section.draftId !== sectionId) return section;
    //     const newTabs = section.tabs.filter((_, i) => i !== tabIndex);
    //     return {
    //       ...section,
    //       tabs: newTabs.map((tab, i) => ({ ...tab, index: i })),
    //     };
    //   }),
    // );
    // updateUI(sectionId, { activeTabIndex: 0 });

    if (!scriptBlockDraftId) return;
    store.dispatch(deleteTabDraftAction(scriptBlockDraftId, tabId));
  };

  const renameTab = (tabId: string, tabIndex: number, newName: string) => {
    // onUpdateConfigurationSections(
    //   configurationSections.map((section) => {
    //     if (section.draftId !== sectionId) return section;
    //     const updatedTabs = [...section.tabs];
    //     updatedTabs[tabIndex] = { ...updatedTabs[tabIndex], name: newName };
    //     return { ...section, tabs: updatedTabs };
    //   }),
    // );
    if (!scriptBlockDraftId) return;
    store.dispatch(
      updateTabDraftAction(scriptBlockDraftId, tabId, newName, tabIndex),
    );
  };

  const renameSection = (sectionId: string, newName: string) => {
    // onUpdateConfigurationSections(
    //   configurationSections.map((s) =>
    //     s.draftId === sectionId ? { ...s, name: newName } : s,
    //   ),
    // );
    if (!scriptBlockDraftId) return;
    store.dispatch(
      updateSectionDraftAction(scriptBlockDraftId, sectionId, 2, newName, 2, 2),
    );
  };

  // if (!isOpen) return null;
  return (
    <div
      className={classNames(
        "text-white bg-[#2E2BA1] flex-col z-50 overflow-y-auto resize",
        // isSidebar
        //   ? "w-[26vw] h-[94vh] border-l border-white/20"
        "fixed top-1/2 left-1/2 w-[60vw] transform -translate-x-1/2 -translate-y-1/2 rounded-lg shadow-lg border border-white/20",
        "p-4",
      )}
      style={{
        borderColor: "#3D3AB8",
        minHeight: "200px",
        maxHeight: "90vh",
        height: "auto",
        resize: "vertical",
        overflow: "auto",
      }}
    >
      <div className="flex items-center justify-between px-4 py-2">
        <h2 className="text-lg font-semibold">Configuration</h2>
      </div>

      {configurationSections?.map((section) => {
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
                    updateUI(section.draftId, { isExpanded: !ui.isExpanded })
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
                        onChange={(e) =>
                          // updateUI(tab.draftId, {
                          //   editingTabValue: e.target.value,
                          // })
                          setUpdateUITab(e.target.value)
                        }
                        onBlur={() => {
                          renameTab(tab.draftId, i, updateUITab);
                          // updateUI(tab.draftId, { editingTabIndex: null });
                          setUpdateUITab("");
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            renameTab(tab.draftId, i, updateUITab);
                            // updateUI(tab.draftId, {
                            //   editingTabIndex: null,
                            // });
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
  );
};
