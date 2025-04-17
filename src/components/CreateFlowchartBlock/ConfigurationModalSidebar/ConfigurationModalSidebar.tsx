import React, { useEffect, useState } from "react";
import classNames from "classnames";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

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

interface ConfigurationModalSidebarProps {
  isOpen: boolean;
  mode: "CENTER" | "RIGHT";
  onClose: () => void;
  configurationSections: ConfigurationSectionDTO[];
  onUpdateConfigurationSections: (updated: ConfigurationSectionDTO[]) => void;
}

export const ConfigurationModalSidebar: React.FC<
  ConfigurationModalSidebarProps
> = ({
  isOpen,
  mode,
  onClose,
  configurationSections,
  onUpdateConfigurationSections,
}) => {
  const [sectionUIStates, setSectionUIStates] = useState<
    Record<string, SectionUIState>
  >({});

  useEffect(() => {
    const initialUI: Record<string, SectionUIState> = {};
    configurationSections.forEach((s) => {
      initialUI[s.id] = initialUI[s.id] || {
        isExpanded: true,
        activeTabIndex: 0,
        editingHeader: false,
        editingTabIndex: null,
        editingTabValue: "",
      };
    });
    setSectionUIStates(initialUI);
  }, [configurationSections]);

  const isSidebar = mode === "RIGHT";

  const updateUI = (id: string, updates: Partial<SectionUIState>) => {
    setSectionUIStates((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...updates },
    }));
  };

  const createNewTab = (): TabDTO => ({
    id: crypto.randomUUID(),
    index: 0,
    name: "New Tab",
    elements: [],
  });

  const createNewSection = (): ConfigurationSectionDTO => ({
    id: crypto.randomUUID(),
    type: "BLOCK",
    index: configurationSections.length,
    name: `Section ${configurationSections.length + 1}`,
    columns: 2,
    rows: 2,
    tabs: [createNewTab()],
  });

  const addSection = () => {
    const newSection = createNewSection();
    onUpdateConfigurationSections([...configurationSections, newSection]);
    setSectionUIStates((prev) => ({
      ...prev,
      [newSection.id]: {
        isExpanded: true,
        activeTabIndex: 0,
        editingHeader: false,
        editingTabIndex: null,
        editingTabValue: "",
      },
    }));
  };

  const deleteSection = (sectionId: string) => {
    onUpdateConfigurationSections(
      configurationSections.filter((s) => s.id !== sectionId),
    );
    setSectionUIStates((prev) => {
      const copy = { ...prev };
      delete copy[sectionId];
      return copy;
    });
  };

  const addTab = (sectionId: string) => {
    const section = configurationSections.find((s) => s.id === sectionId);
    if (!section) return;

    const updated = configurationSections.map((s) =>
      s.id === sectionId
        ? {
            ...s,
            tabs: [
              ...s.tabs,
              {
                ...createNewTab(),
                index: s.tabs.length,
                name: `Tab ${s.tabs.length + 1}`,
              },
            ],
          }
        : s,
    );

    onUpdateConfigurationSections(updated);

    updateUI(sectionId, {
      activeTabIndex: section.tabs.length,
    });
  };

  const deleteTab = (sectionId: string, tabIndex: number) => {
    onUpdateConfigurationSections(
      configurationSections.map((section) => {
        if (section.id !== sectionId) return section;
        const newTabs = section.tabs.filter((_, i) => i !== tabIndex);
        return {
          ...section,
          tabs: newTabs.map((tab, i) => ({ ...tab, index: i })),
        };
      }),
    );
    updateUI(sectionId, { activeTabIndex: 0 });
  };

  const renameTab = (sectionId: string, tabIndex: number, newName: string) => {
    onUpdateConfigurationSections(
      configurationSections.map((section) => {
        if (section.id !== sectionId) return section;
        const updatedTabs = [...section.tabs];
        updatedTabs[tabIndex] = { ...updatedTabs[tabIndex], name: newName };
        return { ...section, tabs: updatedTabs };
      }),
    );
  };

  const renameSection = (sectionId: string, newName: string) => {
    onUpdateConfigurationSections(
      configurationSections.map((s) =>
        s.id === sectionId ? { ...s, name: newName } : s,
      ),
    );
  };

  if (!isOpen) return null;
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
        <button onClick={onClose} className="text-xl">
          ×
        </button>
      </div>

      {configurationSections.map((section) => {
        const ui = sectionUIStates[section.id];
        if (!ui) return null;

        return (
          <div
            key={section.id}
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
                    updateUI(section.id, { editingTabValue: e.target.value })
                  }
                  onBlur={() => {
                    renameSection(section.id, ui.editingTabValue);
                    updateUI(section.id, { editingHeader: false });
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      renameSection(section.id, ui.editingTabValue);
                      updateUI(section.id, { editingHeader: false });
                    }
                  }}
                  className="bg-transparent border-b border-white outline-none text-white font-medium"
                />
              ) : (
                <span
                  className="font-medium text-white cursor-pointer"
                  onDoubleClick={() =>
                    updateUI(section.id, {
                      editingHeader: true,
                      editingTabValue: section.name,
                    })
                  }
                >
                  {section.name}
                </span>
              )}

              <div className="flex gap-2">
                <button
                  onClick={() =>
                    updateUI(section.id, { isExpanded: !ui.isExpanded })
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
                        key={tab.id}
                        autoFocus
                        value={ui.editingTabValue}
                        className="bg-[#5D5AE0] text-white px-2 py-1 text-sm rounded"
                        onChange={(e) =>
                          updateUI(section.id, {
                            editingTabValue: e.target.value,
                          })
                        }
                        onBlur={() => {
                          renameTab(section.id, i, ui.editingTabValue);
                          updateUI(section.id, { editingTabIndex: null });
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            renameTab(section.id, i, ui.editingTabValue);
                            updateUI(section.id, { editingTabIndex: null });
                          }
                        }}
                      />
                    ) : (
                      <div
                        key={tab.id}
                        className={classNames(
                          "flex items-center gap-1 px-3 py-1 cursor-pointer text-sm whitespace-nowrap mb-0 rounded-t-md",
                          ui.activeTabIndex === i
                            ? "bg-[#5D5AE0] text-white"
                            : "bg-transparent text-white",
                        )}
                        onClick={() =>
                          updateUI(section.id, { activeTabIndex: i })
                        }
                        onDoubleClick={() =>
                          updateUI(section.id, {
                            editingTabIndex: i,
                            editingTabValue: tab.name,
                          })
                        }
                      >
                        <span>{tab.name}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteTab(section.id, i);
                          }}
                        >
                          <CloseIcon fontSize="small" />
                        </button>
                      </div>
                    ),
                  )}

                  <button
                    onClick={() => addTab(section.id)}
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
                      onClick={() => deleteSection(section.id)}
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
