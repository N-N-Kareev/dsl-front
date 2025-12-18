import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { DashboardWidget } from "@/src/store/slices/dashboard.slice";
import React, { useState } from "react";

interface WidgetItemProps {
  widget: DashboardWidget;
}

const WidgetItemView: React.FC<WidgetItemProps> = ({ widget }) => {
  const { dashboard } = useAppSelector((state) => state.dashboard);
  const [isLoading, setIsLoading] = useState(true);

  const htmlUrl = widget.htmlRootUrl
    ? `${widget.htmlRootUrl}&widgetId=${widget.id}&sessionId=${dashboard?.sessionId}`
    : "";

  return (
    <>
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          pointerEvents: "all",
          overflow: "hidden",
          background: "transparent",
          borderRadius: 8,
        }}
      >
        <iframe
          src={htmlUrl}
          onLoad={() => {
            setIsLoading(false);
          }}
          width="100%"
          style={{
            opacity: isLoading ? 0 : 1,
            width: "100%",
            height: "100%",
            border: "none",
            borderRadius: 8,
            pointerEvents: "auto",
            background: "transparent",
          }}
        />
      </div>
    </>
  );
};

export default WidgetItemView;
