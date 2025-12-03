import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import { useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { SyncLoader } from "react-spinners";

interface WidgetItemProps {
  widget: DashboardWidget;
  onWidgetLoad: (widgetId: string) => void;
}

const WidgetItem: React.FC<WidgetItemProps> = ({ widget, onWidgetLoad }) => {
  const searchParams = useSearchParams();
  const viewMode = searchParams.get("viewMode") === "true";
  const dispatch = useAppDispatch();
  const { dashboard } = useAppSelector((state) => state.dashboard);
  const [isLoading, setIsLoading] = useState(true);

  const htmlUrl = widget.htmlRootUrl
    ? `${widget.htmlRootUrl}&widgetId=${widget.id}&sessionId=${dashboard?.sessionId}`
    : "";

  console.log("htmlUrl", htmlUrl);

  const onWidgetClick = (widget: DashboardWidget) => async () => {
    dispatch(appActions.setToolbarIsOpen(false));
    dispatch(
      appActions.openToolbarSettings({
        widgetTemplateId: widget.widgetTemplateId,
        widgetId: widget.sourceId as string,
      }),
    );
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
          backdropFilter: !viewMode ? "blur(6px)" : "none",
          WebkitBackdropFilter: !viewMode ? "blur(6px)" : "none",
          borderRadius: 8,
          border: "1px solid rgba(255, 255, 255, 0.06)",
          boxShadow: !viewMode ? "0 0px 10px rgba(216, 216, 216, 0.18)" : "",
          transition: "box-shadow 0.3s ease",
        }}
        onMouseEnter={(e) => {
          if (viewMode) return;
          e.currentTarget.style.boxShadow =
            "8px 8px 20px rgba(207, 200, 200, 0.15)";
        }}
        onMouseLeave={(e) => {
          if (viewMode) return;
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
            onWidgetLoad(widget.id);
          }}
          width="100%"
          style={{
            opacity: isLoading ? 0 : 1,
            width: "100%",
            height: "100%",
            border: "none",
            borderRadius: 8,
            pointerEvents: viewMode ? "auto" : "none",
          }}
        />
      </div>
    </>
  );
};

export default WidgetItem;
