import { useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState, memo } from "react";
import { Rnd } from "react-rnd";

import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { useAppDispatch } from "@/src/hooks/typedAsyncThunk";
import { DashboardWidget } from "@/src/store/slices/dashboard.slice";
import WidgetItemView from "./WidgetItemView";

type Props = {
  widgets: DashboardWidget[];
};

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

const WidgetGridLayoutComponentView: React.FC<Props> = ({ widgets }) => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const viewMode = searchParams.get("viewMode") === "true";

  const [localWidgets, setLocalWidgets] = useState<DashboardWidget[]>([]);
  const [loadingState, setLoadingState] = useState<Record<string, boolean>>({});
  const [collidingIds, setCollidingIds] = useState<Set<string>>(new Set());

  const hadCollisionRef = useRef(false);
  const isDraggingRef = useRef(false);
  const isResizingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocalWidgets(widgets.map((w) => ({ ...w })));
    const initialLoadingState: Record<string, boolean> = {};
    widgets.forEach((w) => {
      initialLoadingState[w.id] = false;
    });
    setLoadingState(initialLoadingState);
  }, [widgets]);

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
      setLocalWidgets(widgets.map((w) => ({ ...w })));
    }
  }, [widgets, localWidgets]);

  useEffect(() => {
    if (!containerRef.current) return;

    const updateToContainerSize = () => {
      if (!containerRef.current) return;
      const { offsetWidth, offsetHeight } = containerRef.current;

      setLocalWidgets((prev) => {
        if (prev.length !== 1) return prev;
        const w = prev[0];

        if (viewMode) {
          if (
            w.x === 0 &&
            w.y === 0 &&
            Math.abs(w.w - offsetWidth) < 2 &&
            Math.abs(w.h - offsetHeight) < 2
          ) {
            return prev;
          }
          return [{ ...w, x: 0, y: 0, w: offsetWidth, h: offsetHeight }];
        }

        const tolerance = 20;
        const isAtOrigin = w.x === 0 && w.y === 0;
        const isNearFullWidth =
          Math.abs(w.w - offsetWidth) < tolerance || w.w > offsetWidth;
        const isNearFullHeight =
          Math.abs(w.h - offsetHeight) < tolerance || w.h > offsetHeight;

        if (isAtOrigin && isNearFullWidth && isNearFullHeight) {
          if (w.w === offsetWidth && w.h === offsetHeight) return prev;
          return [{ ...w, w: offsetWidth, h: offsetHeight }];
        }

        return prev;
      });
    };

    updateToContainerSize();

    const resizeObserver = new ResizeObserver(() => {
      window.requestAnimationFrame(updateToContainerSize);
    });

    resizeObserver.observe(containerRef.current);

    return () => resizeObserver.disconnect();
  }, [viewMode]);

  useEffect(() => {
    setCollidingIds(getCollidingWidgetIds(localWidgets));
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
    const intervalId = window.setInterval(() => {
      if (viewMode) return;
      const ids = getCollidingWidgetIds(localWidgets);
      if (ids.size > 0 && !hadCollisionRef.current) {
        hadCollisionRef.current = true;
        dispatch(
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

    return () => {
      window.clearInterval(intervalId);
    };
  }, [localWidgets, viewMode, dispatch]);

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

    const newPos = { ...widget, x: widget.x + dx, y: widget.y + dy };

    if (!isWithinBounds(newPos)) {
      console.log(`❌ Widget ${widget.id} would be pushed out of bounds`);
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
      if (!pushed) return false;
    }
    widgetsMap[widget.id] = newPos;
    moved.add(widget.id);
    return true;
  };

  return (
    <div
      ref={containerRef}
      style={{ position: "relative", width: "100%", height: "100%" }}
    >
      {localWidgets.map((widget, index) => (
        <Rnd
          key={widget.sourceId || widget.id || index}
          size={{ width: widget.w, height: widget.h }}
          position={{ x: widget.x, y: widget.y }}
          minWidth={200}
          minHeight={150}
          bounds="parent"
          disableDragging={true}
        >
          <WidgetItemView
            widget={widget}
            onWidgetLoad={handleWidgetLoad}
            isColliding={collidingIds.has(widget.id)}
          />
        </Rnd>
      ))}
    </div>
  );
};

WidgetGridLayoutComponentView.displayName = "WidgetGridLayoutComponentView";

export const WidgetGridLayoutView = memo(WidgetGridLayoutComponentView);
