"use client";

import React, { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { IWidgetTemplate } from "@/src/models/IWidgetTemplate";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import { WidgetGridLayoutView } from "./WidgetGridLayoutView";

interface ICanvasGridProps {
  width: number;
  height: number;
}

export interface IWidgetTemplateFull extends IWidgetTemplate {
  id: string;
  name: string;
  description: string;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  componentCount: number;
  lastModifiedByName: string;
  createdByName: string;
  fileVersion: string;
  groupId: string;
  groupName: string;
  publicAccess: boolean;
}

const Grid: React.FC<ICanvasGridProps> = ({ width, height }) => {
  const dispatch = useAppDispatch();
  const { widgets } = useAppSelector((state) => state.dashboard);
  const cellSize = 1;
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvasWidth = width;
    const canvasHeight = height;

    const correctedWidgets = widgets
      .map((widget) => {
        let newX = widget.x;
        let newY = widget.y;

        if (widget.x < 0) {
          newX = 0;
        } else if (widget.x + widget.w > canvasWidth) {
          newX = Math.max(0, canvasWidth - widget.w);
        }

        if (widget.y < 0) {
          newY = 0;
        } else if (widget.y + widget.h > canvasHeight) {
          newY = Math.max(0, canvasHeight - widget.h);
        }

        if (newX !== widget.x || newY !== widget.y) {
          return {
            ...widget,
            x: newX,
            y: newY,
          };
        }
        return null;
      })
      .filter(Boolean);

    if (correctedWidgets.length > 0) {
      correctedWidgets.forEach((corrected) => {
        dispatch(dashboardActions.updateWidget(corrected));
      });
    }
  }, [widgets, width, height, dispatch]);

  return (
    <>
      <div
        ref={gridRef}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          backgroundSize: `${cellSize}px ${cellSize}px`,
        }}
      >
        <WidgetGridLayoutView widgets={widgets} />
      </div>
    </>
  );
};

export const MemoGridView = Grid;
