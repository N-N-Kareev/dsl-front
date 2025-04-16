import classNames from "classnames";
import React, { useState } from "react";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

interface ConfigurationModalSidebarProps {
  isOpen: boolean;
  mode: "CENTER" | "RIGHT";
  onClose: () => void;
}

interface EntrySection {
  id: string;
  header: string;
  tabs: string[];
  activeTabIndex: number;
  isExpanded: boolean;
  editingHeader: boolean;
  editingTabIndex: number | null;
  editingTabValue: string;
}

export const ConfigurationModalSidebar: React.FC<
  ConfigurationModalSidebarProps
> = ({ isOpen, mode, onClose }) => {
  const [tabs, setTabs] = useState<string[]>(["Tab 1", "Tab 2"]);
  const [activeTabIndex, setActiveTabIndex] = useState<number>(0);

  const [entryTabs, setEntryTabs] = useState<string[]>(["Entry Tab 1"]);
  const [activeEntryTabIndex, setActiveEntryTabIndex] = useState<number>(0);
  const [isEntryExpanded, setIsEntryExpanded] = useState<boolean>(true);
  const [editingTabIndex, setEditingTabIndex] = useState<number | null>(null);
  const [editingTabValue, setEditingTabValue] = useState<string>("");
  const [entryHeader, setEntryHeader] = useState<string>("Get an entry");
  const [isEditingHeader, setIsEditingHeader] = useState<boolean>(false);

  const [entrySections, setEntrySections] = useState<EntrySection[]>([
    {
      id: crypto.randomUUID(),
      header: "Get an entry",
      tabs: ["Entry Tab 1"],
      activeTabIndex: 0,
      isExpanded: true,
      editingHeader: false,
      editingTabIndex: null,
      editingTabValue: "",
    },
  ]);

  const addEntryTab = () => {
    const newIndex = entryTabs.length + 1;
    setEntryTabs((prev) => [...prev, `Entry Tab ${newIndex}`]);
    setActiveEntryTabIndex(entryTabs.length);
  };

  const removeEntryTab = (index: number) => {
    if (entryTabs.length <= 1) return;
    const newTabs = entryTabs.filter((_, i) => i !== index);
    setEntryTabs(newTabs);
    if (activeEntryTabIndex >= index) {
      setActiveEntryTabIndex((prev) => Math.max(0, prev - 1));
    }
  };

  const updateEntryTabName = (index: number, newName: string) => {
    const updated = [...entryTabs];
    updated[index] = newName;
    setEntryTabs(updated);
    setEditingTabIndex(null);
  };

  if (!isOpen) return null;

  const isSidebar = mode === "RIGHT";

  const addTab = () => {
    const newIndex = tabs.length + 1;
    setTabs((prev) => [...prev, `Tab ${newIndex}`]);
    setActiveTabIndex(tabs.length);
  };

  const removeTab = (index: number) => {
    if (tabs.length <= 1) return;
    const newTabs = tabs.filter((_, i) => i !== index);
    setTabs(newTabs);
    if (activeTabIndex >= index) {
      setActiveTabIndex((prev) => Math.max(0, prev - 1));
    }
  };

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
        // backgroundColor: "#3D3AB89",
        borderColor: "#3D3AB8",
        minHeight: isSidebar ? "300px" : "200px",
        maxHeight: isSidebar ? "94vh" : "90vh",
        height: isSidebar ? "94vh" : "auto",
        maxWidth: isSidebar ? "25vh" : "",
        resize: "vertical",
        overflow: "auto",
      }}
    >
      {/* Top Header */}
      <div
        className="flex items-center justify-between px-4 py-2 "
        style={{ borderColor: "#3D3AB8" }}
      >
        <h2 className="text-lg font-semibold">Configuration</h2>
        <button onClick={onClose}>
          <span className="text-xl">×</span>
        </button>
      </div>

      <div
        className="flex flex-1 flex-col border border-white/20"
        style={{ borderColor: "#3D3AB8" }}
      >
        {/* Home Section */}
        <div className={classNames("flex items-center gap-2 px-4 py-2 ")}>
          <span className="text-xl">🏠</span>
          <span className="font-medium">Home</span>
        </div>

        {/* Tabs */}
        <div
          className={classNames(
            "flex items-center gap-1 mt-2 overflow-x-auto scrollbar-none",
            isSidebar ? "px-4" : "px-4 ",
          )}
        >
          {tabs.map((tab, index) => (
            <div
              key={index}
              className={classNames(
                "flex items-center gap-1 px-3 py-1 cursor-pointer text-sm whitespace-nowrap mb-0 rounded-t-md",
                activeTabIndex === index
                  ? "bg-[#5D5AE0] text-white"
                  : "bg-transparent text-white",
              )}
              onClick={() => setActiveTabIndex(index)}
            >
              <span>{tab}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeTab(index);
                }}
                className="hover:text-gray-300"
              >
                ×
              </button>
            </div>
          ))}
          <button
            onClick={addTab}
            className="ml-1 mb-1 text-white text-lg bg-[#4170FF] px-1 py-0 mb-0 rounded-md hover:opacity-90 shrink-0"
          >
            ＋
          </button>
        </div>

        {/* Home Content with Resizer */}
        <div
          className="overflow-auto border-t bg-[#3D3AB82B] p-4 resize"
          style={{
            resize: "vertical",
            borderColor: "#3D3AB8",
            minHeight: "100px",
            maxHeight: "50vh",
            width: "100%",
          }}
        >
          <p>
            Content for <strong>{tabs[activeTabIndex]}</strong>
          </p>
        </div>
      </div>

      {/* Get an entry section */}
      {entrySections.map((section, sectionIndex) => (
        <div
          key={section.id}
          className="flex mt-5 flex-col border"
          style={{ borderColor: "#3D3AB8", backgroundColor: "#3D3AB82B" }}
        >
          {/* Header */}
          <div
            className="flex justify-between items-center px-4 py-2 border-b"
            style={{ borderColor: "#3D3AB8", backgroundColor: "#3D3AB82B" }}
          >
            {section.editingHeader ? (
              <input
                autoFocus
                className="bg-transparent border-b border-white outline-none text-white font-medium"
                value={section.header}
                onChange={(e) => {
                  const updated = [...entrySections];
                  updated[sectionIndex].header = e.target.value;
                  setEntrySections(updated);
                }}
                onBlur={() => {
                  const updated = [...entrySections];
                  updated[sectionIndex].editingHeader = false;
                  setEntrySections(updated);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const updated = [...entrySections];
                    updated[sectionIndex].editingHeader = false;
                    setEntrySections(updated);
                  }
                }}
              />
            ) : (
              <span
                className="font-medium text-white cursor-pointer"
                onDoubleClick={() => {
                  const updated = [...entrySections];
                  updated[sectionIndex].editingHeader = true;
                  setEntrySections(updated);
                }}
              >
                {section.header}
              </span>
            )}

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const updated = [...entrySections];
                  updated[sectionIndex].isExpanded =
                    !updated[sectionIndex].isExpanded;
                  setEntrySections(updated);
                }}
              >
                {section.isExpanded ? (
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

          {/* Tabs + Content */}
          {section.isExpanded && (
            <div className="flex flex-1 flex-col">
              {/* Tabs */}
              <div className="flex items-center gap-1 mt-2 px-4 overflow-x-auto scrollbar-none">
                {section.tabs.map((tab, tabIndex) => (
                  <div
                    key={tabIndex}
                    className={classNames(
                      "flex items-center gap-1 px-3 py-1 cursor-pointer text-sm whitespace-nowrap mb-0 rounded-t-md",
                      section.activeTabIndex === tabIndex
                        ? "bg-[#5D5AE0] text-white"
                        : "bg-transparent text-white",
                    )}
                    onClick={() => {
                      const updated = [...entrySections];
                      updated[sectionIndex].activeTabIndex = tabIndex;
                      setEntrySections(updated);
                    }}
                    onDoubleClick={() => {
                      const updated = [...entrySections];
                      updated[sectionIndex].editingTabIndex = tabIndex;
                      updated[sectionIndex].editingTabValue =
                        updated[sectionIndex].tabs[tabIndex];
                      setEntrySections(updated);
                    }}
                  >
                    {section.editingTabIndex === tabIndex ? (
                      <input
                        autoFocus
                        className="bg-transparent border-b border-white outline-none text-white"
                        value={section.editingTabValue}
                        onChange={(e) => {
                          const updated = [...entrySections];
                          updated[sectionIndex].editingTabValue =
                            e.target.value;
                          setEntrySections(updated);
                        }}
                        onBlur={() => {
                          const updated = [...entrySections];
                          updated[sectionIndex].tabs[tabIndex] =
                            updated[sectionIndex].editingTabValue;
                          updated[sectionIndex].editingTabIndex = null;
                          setEntrySections(updated);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            const updated = [...entrySections];
                            updated[sectionIndex].tabs[tabIndex] =
                              updated[sectionIndex].editingTabValue;
                            updated[sectionIndex].editingTabIndex = null;
                            setEntrySections(updated);
                          }
                        }}
                      />
                    ) : (
                      <span>{tab}</span>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        const updated = [...entrySections];
                        if (updated[sectionIndex].tabs.length <= 1) return;
                        updated[sectionIndex].tabs = updated[
                          sectionIndex
                        ].tabs.filter((_, i) => i !== tabIndex);
                        updated[sectionIndex].activeTabIndex = Math.max(
                          0,
                          updated[sectionIndex].activeTabIndex - 1,
                        );
                        setEntrySections(updated);
                      }}
                      className="hover:text-gray-300"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const updated = [...entrySections];
                    const newIndex = updated[sectionIndex].tabs.length + 1;
                    updated[sectionIndex].tabs.push(`Entry Tab ${newIndex}`);
                    updated[sectionIndex].activeTabIndex =
                      updated[sectionIndex].tabs.length - 1;
                    setEntrySections(updated);
                  }}
                  className="ml-1 mb-1 text-white text-lg bg-[#4170FF] px-1 py-0 mb-0 rounded-md hover:opacity-90 shrink-0"
                >
                  ＋
                </button>
              </div>

              {/* Content */}
              <div
                className="overflow-hidden mt-2 p-4 resize"
                style={{
                  resize: "vertical",
                  borderColor: "#3D3AB8",
                  borderTopWidth: "1px",
                  backgroundColor: "#3D3AB82B",
                  minHeight: "100px",
                  maxHeight: "50vh",
                  width: "100%",
                }}
              >
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <p>
                      Content for{" "}
                      <strong>
                        {section.tabs[section.activeTabIndex] || "Tab"}
                      </strong>
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => {
                      setEntrySections((prev) =>
                        prev.filter((_, i) => i !== sectionIndex),
                      );
                    }}
                    className="bottom-2 right-2 w-8 h-8 flex items-center justify-center text-white bg-[#4170FF] rounded hover:opacity-90"
                    title="Remove section"
                    style={{ backgroundColor: "#563dff" }}
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}

      <div className="mt-4 flex justify-end">
        <button
          className="text-white text-lg bg-[#4170FF] px-3 py-1 rounded-ms hover:opacity-90"
          style={{ borderRadius: 3 }}
          onClick={() => {
            setEntrySections((prev) => [
              ...prev,
              {
                id: crypto.randomUUID(),
                header: `Get an entry ${prev.length + 1}`,
                tabs: ["Entry Tab 1"],
                activeTabIndex: 0,
                isExpanded: true,
                editingHeader: false,
                editingTabIndex: null,
                editingTabValue: "",
              },
            ]);
          }}
        >
          ＋
        </button>
      </div>
    </div>
  );
};
