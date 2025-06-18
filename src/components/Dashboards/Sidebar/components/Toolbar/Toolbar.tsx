import React, { useState } from "react";
import classNames from "classnames";
import { WidgetsSection } from "@/src/components/Dashboards/Sidebar/components/Toolbar/Sections/WidgetsSection";
import { DataSection } from "@/src/components/Dashboards/Sidebar/components/Toolbar/Sections/DataSection";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { SidebarWrapper } from "./Sections/SidebarWidgets/SideBarWrapper";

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
          "pl-1 pr-3.5": toolbar.order === "list",
          "blur-sm pointer-events-none": view === "EDIT_WIDGET_DATA",
        },
        "w-full z-20 !h-full",
      )}
      style={{
        height,
        backgroundColor: "#10161C80",
        paddingLeft: "6px",
        maxHeight: "100%",
      }}
    >
      <WidgetsSection />
      <DataSection onOpenSidebar={handleOpenSidebar} />

      {/* <SidebarWrapper
        itemId={selectedItemId}
        onClose={handleCloseSidebar}
        isOpen={isSidebarOpen}
      /> */}
    </div>
  );
};
