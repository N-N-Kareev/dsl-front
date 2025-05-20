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

// Проверка на коллизию между двумя виджетами
function isCollision(a: any, b: any) {
  return !(
    a.x + a.w <= b.x ||
    a.x >= b.x + b.w ||
    a.y + a.h <= b.y ||
    a.y >= b.y + b.h
  );
}

// Каскадный сдвиг виджетов вниз
function cascadeShift(
  widgets: any[],
  movedWidget: any,
  ignoredIds = new Set(),
): any[] {
  let updated = [...widgets];
  let queue = [movedWidget];
  const visited = new Set(ignoredIds);

  while (queue.length > 0) {
    const current = queue.shift();
    for (let i = 0; i < updated.length; i++) {
      const w = updated[i];
      if (visited.has(w.id) || w.id === current.id) continue;

      if (isCollision(current, w)) {
        const shifted = {
          ...w,
          y: current.y + current.h,
        };
        updated[i] = shifted;
        visited.add(shifted.id);
        queue.push(shifted);
      }
    }
  }

  return updated;
}

const WidgetTemplateGrid = memo(
  ({ widget, cellSize }: WidgetTemplateGridProps) => {
    const dispatch = useAppDispatch();
    const { dashboard, widgets } = useAppSelector((state) => state.dashboard);

    const { data: templateHTML } = widgetsAPI.useGetWidgetTemplateHTMLQuery({
      widgetTemplateId: widget.widgetTemplateId ?? "",
      sessionId: dashboard?.sessionId ?? "",
    });

    const [isResizing, setIsResizing] = useState(false);

    const handleDragStop = (e: any, data: any) => {
      if (isResizing) return;

      const newX = Math.round(data.x / cellSize);
      const newY = Math.round(data.y / cellSize);

      const movedWidget = { ...widget, x: newX, y: newY };

      let updatedWidgets = widgets.map((w) =>
        w.id === widget.id ? movedWidget : w,
      );

      updatedWidgets = cascadeShift(
        updatedWidgets,
        movedWidget,
        new Set([widget.id]),
      );

      dispatch(dashboardActions.applyWidgetDragWithCollision(updatedWidgets));
    };

    const handleResizeStart = () => {
      setIsResizing(true);
    };

    const handleResizeStop = (e: any, { size }: any) => {
      setIsResizing(false);

      const newW = Math.max(Math.round(size.width / cellSize), 1);
      const newH = Math.max(Math.round(size.height / cellSize), 1);

      const resizedWidget = { ...widget, w: newW, h: newH };
      let updatedWidgets = widgets.map((w) =>
        w.id === widget.id ? resizedWidget : w,
      );

      updatedWidgets = cascadeShift(
        updatedWidgets,
        resizedWidget,
        new Set([widget.id]),
      );

      dispatch(dashboardActions.applyWidgetDragWithCollision(updatedWidgets));
    };

    function cascadeShiftSmart(
      widgets: any[],
      movedWidget: any,
      ignoredIds = new Set(),
      containerWidth = 1000,
      containerHeight = 1000,
    ): any[] {
      let updated = [...widgets];
      let queue = [movedWidget];
      const visited = new Set(ignoredIds);

      const canPlaceWidget = (widget: any) => {
        return (
          widget.x >= 0 &&
          widget.y >= 0 &&
          widget.x + widget.w <= containerWidth &&
          widget.y + widget.h <= containerHeight
        );
      };

      while (queue.length > 0) {
        const current = queue.shift();

        for (let i = 0; i < updated.length; i++) {
          const w = updated[i];
          if (visited.has(w.id) || w.id === current.id) continue;

          if (isCollision(current, w)) {
            const deltaX = current.x + current.w / 2 - (w.x + w.w / 2);
            const deltaY = current.y + current.h / 2 - (w.y + w.h / 2);

            let shifted = { ...w };

            if (Math.abs(deltaX) > Math.abs(deltaY)) {
              // Горизонтальное толкание
              if (deltaX > 0) {
                shifted.x = current.x - current.w;
              } else {
                shifted.x = current.x + w.w;
              }
            } else {
              // Вертикальное толкание
              if (deltaY > 0) {
                shifted.y = current.y - current.h;
              } else {
                shifted.y = current.y + w.h;
              }
            }

            // Проверка: влезает ли толкаемый элемент
            if (!canPlaceWidget(shifted)) {
              // Не помещается — отменяем всё
              return widgets; // Возвращаем исходный массив
            }

            updated[i] = shifted;

            // Добавляем для дальнейшей проверки
            if (!visited.has(shifted.id)) {
              queue.push(shifted);
              visited.add(shifted.id);
            }
          }
        }
      }

      return updated;
    }

    const handleDrag = (e: any, data: any) => {
      if (isResizing) return;

      const newX = Math.round(data.x / cellSize);
      const newY = Math.round(data.y / cellSize);

      const movedWidget = { ...widget, x: newX, y: newY };

      // Обновляем массив с новым положением movedWidget
      let updatedWidgets = widgets.map((w) =>
        w.id === widget.id ? movedWidget : w,
      );

      // Вызываем новую функцию, которая сдвигает виджеты в сторону столкновения
      updatedWidgets = cascadeShiftSmart(
        updatedWidgets,
        movedWidget,
        new Set([widget.id]),
      );

      // Обновляем состояние в "живом времени"
      dispatch(dashboardActions.applyWidgetDragWithCollision(updatedWidgets));
    };

    if (!templateHTML) return <div>loading...</div>;

    return (
      <Draggable
        position={{ x: widget.x * cellSize, y: widget.y * cellSize }}
        grid={[cellSize, cellSize]}
        onDrag={handleDrag}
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
                pointerEvents: "all",
                overflow: "hidden",
                background: "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
                borderRadius: 8,
                border: "1px solid rgba(255, 255, 255, 0.06)",
                boxShadow: "0 0px 10px rgba(216, 216, 216, 0.18)",
                transition: "box-shadow 0.3s ease",
                cursor: "move",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 6px 16px rgba(0,0,0,0.15)";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow =
                  "0 4px 10px rgba(0,0,0,0.1)";
                (e.currentTarget as HTMLDivElement).style.transform =
                  "translateY(0)";
              }}
            >
              <iframe
                src={widget?.htmlRootUrl ?? templateHTML.htmlRootUrl}
                style={{
                  width: "100%",
                  height: "100%",
                  border: "none",
                  borderRadius: 8,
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
