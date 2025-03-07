import { useDashboardAnimationContext } from "@/src/components/Dashboards/Dashboard/DashboardAnimationContext";
import { Loading } from "@/src/components/Loading/Loading";
import { connectWebSocket } from "@/src/helpers/connectWebSocket";
import { getQueryParams } from "@/src/helpers/getQueryParams";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { PopupProps } from "@/src/models/IDashboard";
import { widgetsAPI } from "@/src/store/api/widgetsAPI";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import classNames from "classnames";
import React, { memo, useEffect } from "react";
import { useDispatch } from "react-redux";

interface WidgetTemplateGridProps {
  widget: any;
  cellSize: number;
  handleSetHoveredWidgetId: (id: string) => void;
}

const WidgetTemplateGrid = ({
  widget,
  cellSize,
  handleSetHoveredWidgetId,
}: WidgetTemplateGridProps) => {
  const { isFullscreenMode } = useAppSelector((state) => state.common);
  const { controls } = useDashboardAnimationContext();
  const dispatch = useDispatch();
  const { dashboard } = useAppSelector((state) => state.dashboard);

  const { data: templateHTMl } = widgetsAPI.useGetWidgetTemplateHTMLQuery({
    widgetTemplateId: widget.widgetTemplateId ?? "",
    sessionId: dashboard?.sessionId ?? "",
  });

  const switchDashboard = (newDashboardId: string) => {
    dispatch(dashboardActions.setViewDashboardId(newDashboardId));
    controls.start({ left: -1000, opacity: 0 }).then(() => {
      controls.start({ left: 1000 }).then(() => {
        controls.start({
          left: "50%",
          opacity: 1,
        });
      });
    });
  };

  const showWidgetInPopup = (popup: PopupProps) => {
    dispatch(dashboardActions.setPopup(popup));
  };

  useEffect(() => {
    if (widget?.htmlRootUrl && isFullscreenMode) {
      const { apiKey, sessionId } = getQueryParams(widget?.htmlRootUrl);
      connectWebSocket(sessionId, apiKey, switchDashboard, showWidgetInPopup);
    }
  }, [widget?.htmlRootUrl, isFullscreenMode]);

  if (!templateHTMl) {
    return <div>loading...</div>;
  }

  return (
    <button
      onClick={() => {
        handleSetHoveredWidgetId(widget.id);
      }}
      style={{
        width: "100%",
        height: "100%",
        zIndex: 100,
      }}
    >
      {widget?.htmlRootUrl || templateHTMl.htmlRootUrl ? (
        <div style={{ pointerEvents: "none" }}>
          <iframe
            key={widget.id}
            className={classNames({ "z-30": isFullscreenMode }, "absolute")}
            src={widget?.htmlRootUrl ?? templateHTMl.htmlRootUrl}
            style={{
              // border: "2px solid green",
              left: widget.x * cellSize,
              top: widget.y * cellSize,
              maxWidth: "100vw",
              maxHeight: "100vh",
              width: isFullscreenMode
                ? widget.w * cellSize + 15
                : widget.w * cellSize,
              height: widget.h * cellSize,
            }}
          />
        </div>
      ) : (
        <Loading />
      )}
    </button>
  );
};

export default WidgetTemplateGrid;
