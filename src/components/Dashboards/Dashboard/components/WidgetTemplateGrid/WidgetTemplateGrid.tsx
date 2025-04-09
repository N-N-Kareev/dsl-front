"use client";

import { useDashboardAnimationContext } from "@/src/components/Dashboards/Dashboard/DashboardAnimationContext";
import { Loading } from "@/src/components/Loading/Loading";
import { connectWebSocket } from "@/src/helpers/connectWebSocket";
import { getQueryParams } from "@/src/helpers/getQueryParams";
import { useAppSelector, useAppDispatch } from "@/src/hooks/typedAsyncThunk";
import { PopupProps } from "@/src/models/IDashboard";
import { widgetsAPI } from "@/src/store/api/widgetsAPI";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import classNames from "classnames";
import React, { memo, useEffect, useRef, useState } from "react";

interface WidgetTemplateGridProps {
  widget: any;
  cellSize: number;
}

const WidgetTemplateGrid = ({ widget, cellSize }: WidgetTemplateGridProps) => {
  console.log("Rendering WidgetTemplateGrid for widget:", widget.id);
  console.log(
    "Widget position and size:",
    widget.id,
    "left:",
    widget.x * cellSize,
    "top:",
    widget.y * cellSize,
    "width:",
    widget.w * cellSize,
    "height:",
    widget.h * cellSize,
  );

  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const { isFullscreenMode } = useAppSelector((state) => state.common);
  const { controls } = useDashboardAnimationContext();
  const containerRef = useRef<HTMLDivElement>(null);
  const dispatch = useAppDispatch();
  const { dashboard, draggingStorage } = useAppSelector(
    (state) => state.dashboard,
  );

  const { data: templateHTMl } = widgetsAPI.useGetWidgetTemplateHTMLQuery({
    widgetTemplateId: widget.widgetTemplateId ?? "",
    sessionId: dashboard?.sessionId ?? "",
  });

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    console.log("Drag enter widget:", widget.id, "Timestamp:", Date.now());
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(true);
    dispatch(dashboardActions.setDragOverWidgetId(widget.id));
    console.log("Drag over widget:", widget.id, "Timestamp:", Date.now());
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(false);
    dispatch(dashboardActions.setDragOverWidgetId(null));
    console.log("Drag leave widget:", widget.id, "Timestamp:", Date.now());
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDraggingOver(false);

    console.log(
      "Drop on widget:",
      widget.id,
      "Dragging storage:",
      draggingStorage?.id,
      "Timestamp:",
      Date.now(),
    );

    if (draggingStorage) {
      dispatch(dashboardActions.setTargetWidget(widget));
      dispatch(
        dashboardActions.linkStorageToWidget({
          widgetId: widget.id,
          storageId: draggingStorage.id,
        }),
      );
      console.log(
        "Target widget set to:",
        widget.id,
        "Linked storage:",
        draggingStorage.id,
        "Timestamp:",
        Date.now(),
      );
    }
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left + window.scrollX;
    const y = e.clientY - rect.top + window.scrollY;
    console.log("Double click on widget:", widget.id, "x:", x, "y:", y);

    // Устанавливаем координаты меню и активный элемент через Redux
    dispatch(dashboardActions.setCoordsMenu({ x: e.clientX, y: e.clientY }));
    dispatch(dashboardActions.setActiveEl(widget));
  };

  const switchDashboard = (newDashboardId: string) => {
    dispatch(dashboardActions.setViewDashboardId(newDashboardId));
    controls.start({ left: -1000, opacity: 0 }).then(() => {
      controls.start({ left: 1000 }).then(() => {
        controls.start({ left: "50%", opacity: 1 });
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
    <>
      {widget?.htmlRootUrl || templateHTMl.htmlRootUrl ? (
        <div
          key={widget.id}
          ref={containerRef}
          onDragEnter={handleDragEnter}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onDoubleClick={handleDoubleClick}
          style={{
            position: "absolute",
            left: widget.x * cellSize,
            top: widget.y * cellSize,
            width: isFullscreenMode
              ? widget.w * cellSize + 15
              : widget.w * cellSize,
            height: widget.h * cellSize,
            background: isDraggingOver
              ? "rgba(0, 255, 0, 0.2)"
              : "rgba(0, 0, 255, 0.2)",
            pointerEvents: "auto",
            zIndex: 10,
          }}
        >
          <iframe
            className={classNames({ "z-30": isFullscreenMode }, "absolute")}
            src={widget?.htmlRootUrl ?? templateHTMl.htmlRootUrl}
            style={{
              left: 0,
              top: 0,
              maxWidth: "100vw",
              maxHeight: "100vh",
              width: "100%",
              height: "100%",
              pointerEvents: draggingStorage ? "none" : "auto",
            }}
          />
        </div>
      ) : (
        <Loading />
      )}
    </>
  );
};

export default memo(WidgetTemplateGrid);
