import { DashboardWidget } from "@/src/store/slices/dashboard.slice";
import React, { useEffect, useState } from "react";
import { Rnd } from "react-rnd";
import WidgetItemView from "./WidgetItemView";

type Props = {
  widgets: DashboardWidget[];
};

export const WidgetGridLayoutView: React.FC<Props> = ({ widgets }) => {
  const [localWidgets, setLocalWidgets] = useState<DashboardWidget[]>([]);

  useEffect(() => {
    setLocalWidgets(widgets.map((w) => ({ ...w })));
  }, [widgets]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
      }}
    >
      {localWidgets.map((widget) => (
        <Rnd
          key={widget.id}
          size={{
            width: widget.w,
            height: widget.h,
          }}
          position={{
            x: widget.x,
            y: widget.y,
          }}
          bounds="parent"
          disableDragging={true}
          enableResizing={false}
        >
          <WidgetItemView widget={widget} />
        </Rnd>
      ))}
    </div>
  );
};
