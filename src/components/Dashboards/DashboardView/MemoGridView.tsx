"use client";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { IWidgetTemplate } from "@/src/models/IWidgetTemplate";
import React, { useRef } from "react";
import { WidgetGridLayoutView } from "./WidgetGridLayoutView";

interface ICanvasGridProps {}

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

const Grid: React.FC<ICanvasGridProps> = () => {
  const { widgets } = useAppSelector((state) => state.dashboard);
  const cellSize = 1;
  const gridRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <div
        ref={gridRef}
        style={{
          position: "relative",
          backgroundSize: `${cellSize}px ${cellSize}px`,
        }}
      >
        <WidgetGridLayoutView widgets={widgets} />
      </div>
    </>
  );
};

export const MemoGridView = Grid;
