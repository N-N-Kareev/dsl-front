import { useAppDispatch } from "@/src/hooks/typedAsyncThunk";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import debounce from "lodash/debounce";
import { useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Rnd } from "react-rnd";

import WidgetItem from "../WidgetItem/WidgetItem";
import { store } from "@/src/store/store";
import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";

type Props = {
  widgets: DashboardWidget[];
  onAllWidgetsLoaded?: () => void;
};

export const WidgetGridLayout: React.FC<Props> = ({
                                                    widgets,
                                                    onAllWidgetsLoaded,
                                                  }) => {
  const dispatch = useAppDispatch();
  const [localWidgets, setLocalWidgets] = useState<DashboardWidget[]>([]);
  const lastMovedSet = useRef<Set<string>>(new Set());
  const searchParams = useSearchParams();
  const viewMode = searchParams.get("viewMode") === "true";
  const [loadingState, setLoadingState] = useState<Record<string, boolean>>({});
  const [collidingIds, setCollidingIds] = useState<Set<string>>(new Set());
  const hadCollisionRef = useRef(false);
  const isDraggingRef = useRef(false);
  const isResizingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const normalizeWidgetBounds = useMemo(
    () => (widget: DashboardWidget): DashboardWidget => {
      if (!containerRef.current) return widget;

      const containerWidth = containerRef.current.offsetWidth;
      const containerHeight = containerRef.current.offsetHeight;

      const maxWidth = containerWidth - widget.x;
      const maxHeight = containerHeight - widget.y;

      const normalizedWidget = { ...widget };

      if (widget.x + widget.w > containerWidth) {
        if (widget.w > containerWidth) {
          normalizedWidget.w = containerWidth - 20;
          normalizedWidget.x = 10;
        } else if (maxWidth < widget.w) {
          normalizedWidget.x = Math.max(0, containerWidth - widget.w);
        }
      }

      if (widget.y + widget.h > containerHeight) {
        if (widget.h > containerHeight) {
          normalizedWidget.h = containerHeight - 20;
          normalizedWidget.y = 10;
        } else if (maxHeight < widget.h) {
          normalizedWidget.y = Math.max(0, containerHeight - widget.h);
        }
      }

      return normalizedWidget;
    },
    [],
  );

  useEffect(() => {
    if (localWidgets.length === 0 && widgets.length > 0) {
      // Нормализуем размеры всех виджетов
      const normalizedWidgets = widgets.map((w) =>
        normalizeWidgetBounds({ ...w }),
      );
      setLocalWidgets(normalizedWidgets);

      const initialLoadingState: Record<string, boolean> = {};
      widgets.forEach((w) => {
        initialLoadingState[w.id] = false;
      });
      setLoadingState(initialLoadingState);
    }
  }, [widgets, localWidgets.length, normalizeWidgetBounds]);

  useEffect(() => {
    if (isDraggingRef.current || isResizingRef.current) return;

    const isDifferent =
      widgets.length !== localWidgets.length ||
      widgets.some((w) => {
        const local = localWidgets.find((lw) => lw.id === w.id);
        return (
          !local ||
          w.x !== local.x ||
          w.y !== local.y ||
          w.w !== local.w ||
          w.h !== local.h
        );
      });

    if (isDifferent) {
      const normalizedWidgets = widgets.map((w) =>
        normalizeWidgetBounds({ ...w }),
      );
      setLocalWidgets(normalizedWidgets);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [widgets, normalizeWidgetBounds]);

  useEffect(() => {
    const ids = getCollidingWidgetIds(localWidgets);

    setCollidingIds((prevIds) => {
      // Проверяем, действительно ли изменились коллизии
      if (prevIds.size !== ids.size) return ids;

      for (const id of ids) {
        if (!prevIds.has(id)) return ids;
      }

      // Нет изменений - возвращаем старый Set
      return prevIds;
    });
  }, [localWidgets]);

  const handleWidgetLoad = useCallback((widgetId: string) => {
    setLoadingState((prev) => {
      if (prev[widgetId] === true) return prev;
      return {
        ...prev,
        [widgetId]: true,
      };
    });
  }, []);

  useEffect(() => {
    if (localWidgets.length === 0) return;

    const allLoaded = localWidgets.every((widget) => loadingState[widget.id]);

    if (allLoaded) {
      onAllWidgetsLoaded?.();
    }
  }, [localWidgets, loadingState, onAllWidgetsLoaded]);

  useEffect(() => {
    const interval = setInterval(() => {
      const ids = getCollidingWidgetIds(localWidgets);

      if (ids.size > 0 && !hadCollisionRef.current) {
        hadCollisionRef.current = true;
        store.dispatch(
          openSnackBarAction(
            SnackType.error,
            "Widget layout conflict detected.",
            true,
          ),
        );
      }

      if (ids.size === 0) {
        hadCollisionRef.current = false;
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [localWidgets]);

  const getCollidingWidgetIds = useCallback((widgets: DashboardWidget[]): Set<string> => {
    const result = new Set<string>();

    for (let i = 0; i < widgets.length; i++) {
      for (let j = i + 1; j < widgets.length; j++) {
        const a = widgets[i];
        const b = widgets[j];

        const isOverlap = !(
          a.x + a.w <= b.x ||
          a.x >= b.x + b.w ||
          a.y + a.h <= b.y ||
          a.y >= b.y + b.h
        );

        if (isOverlap) {
          result.add(a.id);
          result.add(b.id);
        }
      }
    }

    return result;
  }, []);

  const isColliding = useCallback((a: DashboardWidget, b: DashboardWidget) => {
    return !(
      a.x + a.w <= b.x ||
      a.x >= b.x + b.w ||
      a.y + a.h <= b.y ||
      a.y >= b.y + b.h
    );
  }, []);

  // Проверка, находится ли виджет в границах контейнера
  const isWithinBounds = useCallback((widget: DashboardWidget): boolean => {
    if (!containerRef.current) return true;

    const containerWidth = containerRef.current.offsetWidth;
    const containerHeight = containerRef.current.offsetHeight;

    return (
      widget.x >= 0 &&
      widget.y >= 0 &&
      widget.x + widget.w <= containerWidth &&
      widget.y + widget.h <= containerHeight
    );
  }, []);

  const pushWidget = useCallback(
    (
      widget: DashboardWidget,
      dx: number,
      dy: number,
      widgetsMap: Record<string, DashboardWidget>,
      moved: Set<string>,
      depth = 0,
      maxDepth = 10,
      collisionChain: Set<string> = new Set(),
    ): boolean => {
      const key = `${widget.id}:${depth}`;
      if (collisionChain.has(key)) return false;
      if (moved.has(widget.id)) return true;
      if (depth > maxDepth) return false;

      const newPos = {
        ...widget,
        x: widget.x + dx,
        y: widget.y + dy,
      };

      // КРИТИЧНО: Проверяем границы контейнера
      if (!isWithinBounds(newPos)) {
        console.log(
          `❌ Widget ${widget.id} would be pushed out of bounds:`,
          newPos,
        );
        return false;
      }

      const collisions = Object.values(widgetsMap).filter(
        (w) => w.id !== widget.id && isColliding(newPos, w),
      );

      if (collisions.length === 0) {
        widgetsMap[widget.id] = newPos;
        moved.add(widget.id);
        return true;
      }

      collisionChain.add(key);

      for (const collided of collisions) {
        const pushed = pushWidget(
          collided,
          dx,
          dy,
          widgetsMap,
          moved,
          depth + 1,
          maxDepth,
          collisionChain,
        );
        if (!pushed) {
          console.log(
            `❌ Cannot push widget ${collided.id}, blocking movement of ${widget.id}`,
          );
          return false;
        }
      }

      widgetsMap[widget.id] = newPos;
      moved.add(widget.id);
      return true;
    },
    [isColliding, isWithinBounds],
  );

  const handleDrag = useCallback(
    (widget: DashboardWidget, x: number, y: number) => {
      const dx = x - widget.x;
      const dy = y - widget.y;

      const widgetsMap: Record<string, DashboardWidget> = {};
      localWidgets.forEach((w) => {
        widgetsMap[w.id] = { ...w };
      });

      const moved = new Set<string>();
      const collisionChain = new Set<string>();
      const canMove = pushWidget(
        widget,
        dx,
        dy,
        widgetsMap,
        moved,
        0,
        10,
        collisionChain,
      );

      if (canMove) {
        const updatedWidgets = localWidgets.map((w) =>
          moved.has(w.id) ? widgetsMap[w.id] : w,
        );
        lastMovedSet.current = new Set(moved);
        setLocalWidgets(updatedWidgets);
      } else {
        console.log(`🚫 Movement blocked for widget ${widget.id}`);
      }
    },
    [localWidgets, pushWidget],
  );

  const debouncedDispatchUpdates = useCallback(
    debounce((updates: DashboardWidget[]) => {
      updates.forEach((widget) => {
        dispatch(dashboardActions.updateWidget(widget));
      });
    }, 400),
    [dispatch],
  );

  const handleDragStop = useCallback(() => {
    const moved = lastMovedSet.current;
    const updates = localWidgets.filter((w) => moved.has(w.id));
    debouncedDispatchUpdates(updates);
    lastMovedSet.current.clear();
  }, [localWidgets, debouncedDispatchUpdates]);

  const handleResizeStop = useCallback(
    (
      widget: DashboardWidget,
      w: number,
      h: number,
      x: number,
      y: number,
    ) => {
      const updatedWidget = { ...widget, w, h, x, y };
      setLocalWidgets((prev) =>
        prev.map((w) => (w.id === widget.id ? updatedWidget : w)),
      );
      dispatch(dashboardActions.updateWidget(updatedWidget));
    },
    [dispatch],
  );

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
      }}
    >
      {localWidgets.map((widget, index) => (
        <Rnd
          key={widget.sourceId || index}
          size={{
            width: widget.w,
            height: widget.h,
          }}
          position={{
            x: widget.x,
            y: widget.y,
          }}
          onDragStart={() => {
            isDraggingRef.current = true;
          }}
          onDrag={(e, d) => handleDrag(widget, d.x, d.y)}
          onDragStop={() => {
            isDraggingRef.current = false;
            handleDragStop();
          }}
          onResizeStart={() => {
            isResizingRef.current = true;
          }}
          onResize={(e, direction, ref, delta, position) => {
            const newWidget = {
              ...widget,
              w: parseInt(ref.style.width),
              h: parseInt(ref.style.height),
              x: position.x,
              y: position.y,
            };
            setLocalWidgets((prev) =>
              prev.map((w) => (w.id === widget.id ? newWidget : w)),
            );
          }}
          onResizeStop={(e, direction, ref, delta, position) => {
            isResizingRef.current = false;
            handleResizeStop(
              widget,
              parseInt(ref.style.width),
              parseInt(ref.style.height),
              position.x,
              position.y,
            );
          }}
          minWidth={200}
          minHeight={150}
          bounds="parent"
          disableDragging={viewMode}
          enableResizing={
            viewMode
              ? false
              : {
                top: true,
                right: true,
                bottom: true,
                left: true,
                topRight: true,
                bottomRight: true,
                bottomLeft: true,
                topLeft: true,
              }
          }
        >
          <WidgetItem
            widget={widget}
            onWidgetLoad={handleWidgetLoad}
            isColliding={collidingIds.has(widget.id)}
          />
        </Rnd>
      ))}
    </div>
  );
};
