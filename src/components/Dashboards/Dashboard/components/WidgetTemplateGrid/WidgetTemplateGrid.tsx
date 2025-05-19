"use client";
import React, { memo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { widgetsAPI } from "@/src/store/api/widgetsAPI";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import Draggable from "react-draggable";
import { ResizableBox } from "react-resizable";
import "react-resizable/css/styles.css";

interface WidgetTemplateGridProps {
  widget: any;
  cellSize: number;
}

const MIN_SIZE = 30;

const WidgetTemplateGrid = memo(
  ({ widget, cellSize }: WidgetTemplateGridProps) => {
    const dispatch = useAppDispatch();
    const { dashboard } = useAppSelector((state) => state.dashboard);

    const { data: templateHTML } = widgetsAPI.useGetWidgetTemplateHTMLQuery({
      widgetTemplateId: widget.widgetTemplateId ?? "",
      sessionId: dashboard?.sessionId ?? "",
    });

    const [isResizing, setIsResizing] = useState(false);

    const handleDragStop = (e: any, data: any) => {
      if (isResizing) return; // игнорируем драг при ресайзе

      const newX = Math.round(data.x);
      const newY = Math.round(data.y);

      dispatch(
        dashboardActions.updateWidget({
          id: widget.id,
          x: newX,
          y: newY,
        }),
      );
    };

    const handleResizeStart = () => {
      setIsResizing(true);
    };

    const handleResizeStop = (e: any, { size }: any) => {
      setIsResizing(false);

      const newW = Math.max(Math.round(size.width / cellSize), 1);
      const newH = Math.max(Math.round(size.height / cellSize), 1);

      dispatch(
        dashboardActions.updateWidget({
          id: widget.id,
          w: newW,
          h: newH,
        }),
      );
    };

    if (!templateHTML) return <div>loading...</div>;

    return (
      <Draggable
        position={{ x: widget.x, y: widget.y }}
        grid={[1, 1]}
        onStop={handleDragStop}
        cancel=".react-resizable-handle"
        disabled={isResizing}
        bounds="parent"
      >
        <div
          onDoubleClick={(e) => {
            const x = e.clientX;
            const y = e.clientY;
            dispatch(dashboardActions.setMenuTargetEl(widget));
            dispatch(dashboardActions.setContextMenuCoords({ x, y }));
          }}
          style={{ position: "absolute" }}
        >
          <ResizableBox
            key={`${widget.id}-${widget.w}-${widget.h}`}
            width={Math.max(widget.w * cellSize, MIN_SIZE)}
            height={Math.max(widget.h * cellSize, MIN_SIZE)}
            minConstraints={[MIN_SIZE, MIN_SIZE]}
            onResizeStart={handleResizeStart}
            onResizeStop={handleResizeStop}
            resizeHandles={["se"]}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                position: "relative",
                background: "transparent",
                pointerEvents: "all",
                overflow: "hidden",
              }}
            >
              <iframe
                src={widget?.htmlRootUrl ?? templateHTML.htmlRootUrl}
                style={{
                  width: "100%",
                  height: "100%",
                  border: "none",
                  pointerEvents: "none",
                }}
              />
            </div>
          </ResizableBox>
        </div>
      </Draggable>
    );
  },
);

WidgetTemplateGrid.displayName = "WidgetTemplateGrid";

export default WidgetTemplateGrid;
