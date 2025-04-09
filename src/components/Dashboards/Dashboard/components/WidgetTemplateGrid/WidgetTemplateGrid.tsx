"use client";
import React, { memo, useCallback, useState } from "react";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { widgetsAPI } from "@/src/store/api/widgetsAPI";

interface WidgetTemplateGridProps {
  widget: any;
  cellSize: number;
}

const WidgetTemplateGrid = memo(
  ({ widget, cellSize }: WidgetTemplateGridProps) => {
    const [isDraggingOver, setIsDraggingOver] = useState(false);
    const { dashboard } = useAppSelector((state) => state.dashboard);
    const { data: templateHTMl } = widgetsAPI.useGetWidgetTemplateHTMLQuery({
      widgetTemplateId: widget.widgetTemplateId ?? "",
      sessionId: dashboard?.sessionId ?? "",
    });

    const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDraggingOver(true);
    }, []);

    const handleDragLeave = useCallback(
      (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDraggingOver(false);
      },
      [],
    );

    if (!templateHTMl) return <div>loading...</div>;

    return (
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        style={{
          position: "absolute",
          left: widget.x * cellSize,
          top: widget.y * cellSize,
          width: widget.w * cellSize,
          height: widget.h * cellSize,
          background: isDraggingOver ? "rgba(0, 255, 0, 0.2)" : "transparent",
          pointerEvents: "all",
          zIndex: 2,
        }}
      >
        <iframe
          src={widget?.htmlRootUrl ?? templateHTMl.htmlRootUrl}
          style={{
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            border: "none",
          }}
        />
      </div>
    );
  },
);

WidgetTemplateGrid.displayName = "WidgetTemplateGrid";

export default WidgetTemplateGrid;
