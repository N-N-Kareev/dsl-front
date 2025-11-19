import React, { useState } from "react";
import classNames from "classnames";
import { WidgetsSection } from "@/src/components/Dashboards/Sidebar/components/Toolbar/Sections/WidgetsSection";
import { DataSection } from "@/src/components/Dashboards/Sidebar/components/Toolbar/Sections/DataSection";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";

interface ToolbarProps {
  height: number;
  onToggleSidebar: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  height,
  onToggleSidebar,
}) => {
  const { toolbar } = useAppSelector((state) => state.common);
  const { view } = useAppSelector((state) => state.dashboard);

  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const handleOpenSidebar = (id: string) => {
    setSelectedItemId(id);
    setSidebarOpen(true);
    onToggleSidebar();
  };

  const handleCloseSidebar = () => {
    setSidebarOpen(false);
    setSelectedItemId(null);
    onToggleSidebar();
  };

  return (
    <div
      className={classNames(
        {
          "pl-1": toolbar.order === "list",
          "blur-sm pointer-events-none": view === "EDIT_WIDGET_DATA",
        },
        "w-full z-20 !h-full shrink-0 flex flex-col gap-1 transition-all duration-300",
      )}
      style={{
        // height,
        backgroundColor: "#10161C80",
        paddingLeft: "6px",
        paddingRight: "0px",
        maxHeight: "94.5vh",
        borderRadius: "16px",
        scrollbarWidth: "none",
      }}
    >
      <div
        className="flex-1 overflow-y-auto p-1 flex flex-col gap-4 hide-scrollbar"
        style={{ scrollbarWidth: "none" }}
      >
        <WidgetsSection />
        <DataSection onOpenSidebar={handleOpenSidebar} />
      </div>
    </div>
  );
};
