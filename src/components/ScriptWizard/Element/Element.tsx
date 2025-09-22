"use client";

import React, { forwardRef } from "react";
import { useDrag } from "react-dnd";
import { CreateElementDraftDTO } from "../config/componentTypes";

interface DraggableElementProps {
  id: string;
  type: string;
  x: number;
  y: number;
  element: CreateElementDraftDTO;
}

export const DraggableElement = forwardRef<
  HTMLDivElement,
  DraggableElementProps
>(({ element }, ref) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "ELEMENT",
    item: element, // прокидываем координаты
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={(node) => {
        drag(node);
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }
      }}
      className="px-3 py-2 rounded-md border border-blue-400 bg-blue-100 text-blue-900 cursor-move absolute"
      style={{
        left: element.x,
        top: element.y,
        opacity: isDragging ? 0.5 : 1,
      }}
    >
      {element.type}
    </div>
  );
});

DraggableElement.displayName = "DraggableElement";
