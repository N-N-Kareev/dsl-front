import React from "react";
import { widgetsAPI } from "@/src/store/api/widgetsAPI";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import { skipToken } from "@reduxjs/toolkit/query";

interface WidgetItemProps {
  widget: DashboardWidget;
}

const WidgetItem: React.FC<WidgetItemProps> = ({ widget }) => {
  const { isFullscreenMode } = useAppSelector((state) => state.common);
  const dispatch = useAppDispatch();
  const { dashboard } = useAppSelector((state) => state.dashboard);

  const shouldFetchTemplate = !widget.htmlRootUrl;

  const { data: templateHTML } = widgetsAPI.useGetWidgetTemplateHTMLQuery(
    shouldFetchTemplate
      ? {
          widgetTemplateId: widget.widgetTemplateId ?? "",
          sessionId: dashboard?.sessionId ?? "",
        }
      : skipToken,
  );

  const htmlUrl =
    widget.htmlRootUrl ??
    `${templateHTML?.htmlRootUrl}&widgetId=${widget.id}&sessionId=${dashboard?.sessionId}`;

  if (!htmlUrl) return <div>Loading...</div>;

  return (
    <div
      onDoubleClick={(e) => {
        dispatch(dashboardActions.setMenuTargetEl(widget));
        dispatch(
          dashboardActions.setContextMenuCoords({
            x: e.clientX,
            y: e.clientY,
          }),
        );
      }}
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        pointerEvents: "all",
        overflow: "hidden",
        background: "rgba(255, 255, 255, 0.1)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        borderRadius: 8,
        border: "1px solid rgba(255, 255, 255, 0.06)",
        boxShadow: "0 0px 10px rgba(216, 216, 216, 0.18)",
        transition: "box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "8px 8px 20px rgba(207, 200, 200, 0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
      }}
    >
      <iframe
        src={htmlUrl}
        style={{
          width: "100%",
          height: "100%",
          border: "none",
          borderRadius: 8,
          pointerEvents: isFullscreenMode ? "auto" : "none",
        }}
      />
    </div>
  );
};

export default WidgetItem;
