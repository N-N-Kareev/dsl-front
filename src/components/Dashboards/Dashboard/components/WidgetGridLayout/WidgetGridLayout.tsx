import debounce from "lodash/debounce";
import { useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Rnd } from "react-rnd";

import WidgetItem from "../WidgetItem/WidgetItem";
import { store } from "@/src/store/store";
import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { useAppDispatch } from "@/src/hooks/typedAsyncThunk";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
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

  useEffect(() => {
    if (localWidgets.length === 0 && widgets.length > 0) {
      setLocalWidgets(widgets.map((w) => ({ ...w })));
      const initialLoadingState: Record<string, boolean> = {};
      widgets.forEach((w) => {
        initialLoadingState[w.id] = false;
      });
      setLoadingState(initialLoadingState);
    }
  }, [widgets, localWidgets.length]);

  useEffect(() => {
    if (isDraggingRef.current || isResizingRef.current) return;

    if (widgets.length === 1) return;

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
      setLocalWidgets(widgets.map((w) => ({ ...w })));
    }
  }, [widgets, localWidgets, isDraggingRef.current, isResizingRef.current]);

  useEffect(() => {
    if (!containerRef.current || widgets.length !== 1) return;

    const updateSingleWidgetSize = () => {
      if (!containerRef.current) return;

      const containerW = containerRef.current.offsetWidth;
      const containerH = containerRef.current.offsetHeight;

      if (containerW === 0 || containerH === 0) return;

      setLocalWidgets((prev) => {
        if (prev.length === 0) return prev;
        const currentWidget = prev[0];

        if (
          Math.abs(currentWidget.w - containerW) < 2 &&
          Math.abs(currentWidget.h - containerH) < 2 &&
          currentWidget.x === 0 &&
          currentWidget.y === 0
        ) {
          return prev;
        }

        console.log(
          `[Auto-Resize] Updating widget to: ${containerW}x${containerH}`,
        );

        const updatedWidget = {
          ...currentWidget,
          x: 0,
          y: 0,
          w: containerW,
          h: containerH,
        };

        if (!isDraggingRef.current && !isResizingRef.current) {
          setTimeout(() => {
            dispatch(dashboardActions.updateWidget(updatedWidget));
          }, 0);
        }

        return [updatedWidget];
      });
    };

    const resizeObserver = new ResizeObserver(() => {
      window.requestAnimationFrame(() => {
        updateSingleWidgetSize();
      });
    });

    resizeObserver.observe(containerRef.current);

    updateSingleWidgetSize();

    return () => {
      resizeObserver.disconnect();
    };
  }, [widgets.length, viewMode, dispatch]);

  useEffect(() => {
    const ids = getCollidingWidgetIds(localWidgets);
    setCollidingIds(ids);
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

  const getCollidingWidgetIds = (widgets: DashboardWidget[]): Set<string> => {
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
  };

  const isColliding = (a: DashboardWidget, b: DashboardWidget) => {
    return !(
      a.x + a.w <= b.x ||
      a.x >= b.x + b.w ||
      a.y + a.h <= b.y ||
      a.y >= b.y + b.h
    );
  };

  const isWithinBounds = (widget: DashboardWidget): boolean => {
    if (!containerRef.current) return true;

    const containerWidth = containerRef.current.offsetWidth;
    const containerHeight = containerRef.current.offsetHeight;

    return (
      widget.x >= 0 &&
      widget.y >= 0 &&
      widget.x + widget.w <= containerWidth &&
      widget.y + widget.h <= containerHeight
    );
  };

  const pushWidget = (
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
  };

  const handleDrag = (widget: DashboardWidget, x: number, y: number) => {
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
  };

  const debouncedDispatchUpdates = useCallback(
    debounce((updates: DashboardWidget[]) => {
      updates.forEach((widget) => {
        dispatch(dashboardActions.updateWidget(widget));
      });
    }, 400),
    [dispatch],
  );

  const handleDragStop = () => {
    const moved = lastMovedSet.current;
    const updates = localWidgets.filter((w) => moved.has(w.id));
    debouncedDispatchUpdates(updates);
    lastMovedSet.current.clear();
  };

  const handleResizeStop = (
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
  };

  const isSingleWidgetMode = localWidgets.length === 1;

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
          disableDragging={viewMode || isSingleWidgetMode}
          enableResizing={
            viewMode || isSingleWidgetMode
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
