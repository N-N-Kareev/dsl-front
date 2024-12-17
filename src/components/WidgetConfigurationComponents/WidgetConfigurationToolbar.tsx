import React from "react";
import classNames from "classnames";
import { DataSection } from "@/src/components/Dashboards/Sidebar/components/Toolbar/Sections/DataSection";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { WidgetConfigurationWidgetsSection } from "./WidgetConfigurationWidgetsSection";

interface ToolbarProps {
  height: number;
}

export const WidgetConfigurationToolbar: React.FC<ToolbarProps> = ({
  height,
}) => {
  const { toolbar } = useAppSelector((state) => state.common);
  const { view } = useAppSelector((state) => state.dashboard);
  const isOrderGrid = toolbar.order === "grid";
  const isOrderList = toolbar.order === "list";

  return (
    <div
      className={classNames(
        {
          "px-4": isOrderGrid,
          "pl-1 pr-3.5": isOrderList,
          "blur-sm pointer-events-none": view === "EDIT_WIDGET_DATA",
        },
        "overflow-y-auto w-full z-20 !h-full",
      )}
      style={{ height, backgroundColor: "#232831" }}
    >
      <WidgetConfigurationWidgetsSection />
      <DataSection />
    </div>
  );
};
