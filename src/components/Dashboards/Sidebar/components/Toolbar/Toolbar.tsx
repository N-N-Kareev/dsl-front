import React from "react";
import classNames from "classnames";
import { WidgetsSection } from "@/src/components/Dashboards/Sidebar/components/Toolbar/Sections/WidgetsSection";
import { DataSection } from "@/src/components/Dashboards/Sidebar/components/Toolbar/Sections/DataSection";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";

interface ToolbarProps {
  height: number;
}

export const Toolbar: React.FC<ToolbarProps> = ({ height }) => {
  const { toolbar } = useAppSelector((state) => state.common);
  const { view } = useAppSelector((state) => state.dashboard);
  const isOrderGrid = toolbar.order === "grid";
  const isOrderList = toolbar.order === "list";

  return (
    <div
      className={classNames(
        {
          "pl-1 pr-3.5": isOrderList,
          "blur-sm pointer-events-none": view === "EDIT_WIDGET_DATA",
        },
        " w-full z-20 !h-full",
      )}
      style={{
        height,
        backgroundColor: "#10161C80",
        paddingLeft: "6px",
        maxHeight: "100%",
      }}
    >
      <WidgetsSection />
      <DataSection />
    </div>
  );
};
