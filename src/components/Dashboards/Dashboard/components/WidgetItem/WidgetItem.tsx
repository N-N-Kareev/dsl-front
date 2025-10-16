import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { widgetsAPI } from "@/src/store/api/widgetsAPI";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import { skipToken } from "@reduxjs/toolkit/query";
import React, { useState } from "react";
import { SyncLoader } from "react-spinners";
import { appActions } from "@/src/store/slices/app.slice";

interface WidgetItemProps {
  widget: DashboardWidget;
}

const WidgetItem: React.FC<WidgetItemProps> = ({ widget }) => {
  const { isFullscreenMode } = useAppSelector((state) => state.common);
  const dispatch = useAppDispatch();
  const { dashboard } = useAppSelector((state) => state.dashboard);
  const [isLoading, setIsLoading] = useState(true);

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

  // if (!htmlUrl) return <div>Loading...</div>;

  const onWidgetClick = (widget: DashboardWidget) => async () => {
    dispatch(appActions.setToolbarIsOpen(false));
    dispatch(
      appActions.openToolbarSettings({
        widgetTemplateId: widget.widgetTemplateId,
        // widgetId: widget.id,
        widgetId: widget.sourceId as string,
      }),
    );

    // dispatch(
    //   appActions.setToolbarOrder({
    //     type: "list",
    //     widget,
    //   }),
    // );
  };

  return (
    <>
      <div
        onContextMenu={(e) => {
          e.preventDefault();
          dispatch(dashboardActions.setMenuTargetEl(widget));
          dispatch(
            dashboardActions.setContextMenuCoords({
              x: e.clientX,
              y: e.clientY,
            }),
          );
        }}
        onDoubleClick={onWidgetClick(widget)}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          pointerEvents: "all",
          overflow: "hidden",
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: !isFullscreenMode ? "blur(6px)" : "none",
          WebkitBackdropFilter: !isFullscreenMode ? "blur(6px)" : "none",
          borderRadius: 8,
          border: "1px solid rgba(255, 255, 255, 0.06)",
          boxShadow: !isFullscreenMode
            ? "0 0px 10px rgba(216, 216, 216, 0.18)"
            : "",
          transition: "box-shadow 0.3s ease",
        }}
        onMouseEnter={(e) => {
          if (isFullscreenMode) return;
          e.currentTarget.style.boxShadow =
            "8px 8px 20px rgba(207, 200, 200, 0.15)";
        }}
        onMouseLeave={(e) => {
          if (isFullscreenMode) return;
          e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
        }}
      >
        {isLoading && (
          <SyncLoader
            color="white"
            size={5}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />
        )}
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
            pointerEvents: isFullscreenMode ? "auto" : "none",
          }}
        />
      </div>
    </>
  );
};

export default WidgetItem;
