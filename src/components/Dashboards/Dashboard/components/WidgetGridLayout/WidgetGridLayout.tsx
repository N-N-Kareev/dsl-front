import { useAppDispatch } from "@/src/hooks/typedAsyncThunk";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import debounce from "lodash/debounce";
import { useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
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

  useEffect(() => {
    const ids = getCollidingWidgetIds(localWidgets);
    setCollidingIds(ids);
  }, [localWidgets]);

  // useEffect(() => {
  //   setLocalWidgets(widgets.map((w) => ({ ...w })));
  //   const initialLoadingState: Record<string, boolean> = {};
  //   widgets.forEach((w) => {
  //     initialLoadingState[w.id] = false;
  //   });
  // }, [widgets]);

  const handleWidgetLoad = useCallback((widgetId: string) => {
    setLoadingState((prev) => {
      if (prev[widgetId] === true) return prev; // Пропускаем, если уже загружено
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
  }, [localWidgets, loadingState]);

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

  // useEffect(() => {
  //   const isDifferent =
  //     widgets.length !== localWidgets.length ||
  //     widgets.some(
  //       (w, i) =>
  //         w.id !== localWidgets[i]?.id ||
  //         w.x !== localWidgets[i]?.x ||
  //         w.y !== localWidgets[i]?.y,
  //     );

  //   if (isDifferent) {
  //     setLocalWidgets(widgets.map((w) => ({ ...w })));
  //   }
  // }, [widgets]);

  useEffect(() => {
    if (isDraggingRef.current) return;

    const isDifferent =
      widgets.length !== localWidgets.length ||
      widgets.some(
        (w) =>
          w.x !== localWidgets.find((lw) => lw.id === w.id)?.x ||
          w.y !== localWidgets.find((lw) => lw.id === w.id)?.y ||
          w.w !== localWidgets.find((lw) => lw.id === w.id)?.w ||
          w.h !== localWidgets.find((lw) => lw.id === w.id)?.h,
      );

    if (isDifferent) {
      setLocalWidgets(widgets.map((w) => ({ ...w })));
    }
  }, [widgets]);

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

  return (
    <div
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
          minWidth={30} // минимальная ширина
          minHeight={30}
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
