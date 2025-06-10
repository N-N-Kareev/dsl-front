// import { useAppDispatch } from "@/src/hooks/typedAsyncThunk";
// import { dashboardActions } from "@/src/store/slices/dashboard.slice";
// import React from "react";
// import { Rnd } from "react-rnd";

// type Widget = {
//   id: string;
//   x: number; // позиция в пикселях
//   y: number;
//   w: number; // ширина в пикселях
//   h: number;
// };

// type Props = {
//   widgets: Widget[];
//   // onUpdateWidget: (updated: Widget) => void;
// };

// export const WidgetGridLayout: React.FC<Props> = ({
//   widgets,
//   // onUpdateWidget,
// }) => {
//   const dispatch = useAppDispatch();
//   return (
//     <div
//       style={{
//         position: "relative",
//         width: "100%",
//         height: "100%",
//         background: "#1e1e1e",
//       }}
//     >
//       {widgets.map((widget) => (
//         <Rnd
//           key={widget.id}
//           size={{ width: widget.w, height: widget.h }}
//           position={{ x: widget.x, y: widget.y }}
//           onDragStop={(e, d) => {
//             dispatch(
//               dashboardActions.updateWidget({ ...widget, x: d.x, y: d.y }),
//             );
//           }}
//           onResizeStop={(e, direction, ref, delta, position) => {
//             dispatch(
//               dashboardActions.updateWidget({
//                 ...widget,
//                 x: position.x,
//                 y: position.y,
//                 w: parseInt(ref.style.width, 10),
//                 h: parseInt(ref.style.height, 10),
//               }),
//             );
//           }}
//           bounds="parent"
//           style={{
//             backgroundColor: "#333",
//             border: "1px solid #666",
//             borderRadius: 4,
//             color: "#fff",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           {widget.id}
//         </Rnd>
//       ))}
//     </div>
//   );
// };

// ==========================================================================================================================

import { useAppDispatch } from "@/src/hooks/typedAsyncThunk";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import React, { useState } from "react";
import { Rnd } from "react-rnd";
import WidgetItem from "../WidgetItem/WidgetItem";

type Props = {
  widgets: DashboardWidget[];
};

export const WidgetGridLayout: React.FC<Props> = ({ widgets }) => {
  // Для хранения предыдущих координат/размеров (id -> widget)
  const [prevWidgets, setPrevWidgets] = useState<
    Record<string, DashboardWidget>
  >({});
  const dispatch = useAppDispatch();
  // Проверка коллизии двух прямоугольников
  const isColliding = (a: DashboardWidget, b: DashboardWidget) => {
    return !(
      a.x + a.w <= b.x ||
      a.x >= b.x + b.w ||
      a.y + a.h <= b.y ||
      a.y >= b.y + b.h
    );
  };

  // Проверка коллизии виджета с остальными
  const checkCollisionWithOthers = (widget: DashboardWidget) => {
    return widgets.some((w) => w.id !== widget.id && isColliding(w, widget));
  };

  const onUpdateWidget = (updated: DashboardWidget) => {
    dispatch(dashboardActions.updateWidget(updated));
  };

  const handleDragStop = (widget: DashboardWidget, x: number, y: number) => {
    const updated = { ...widget, x, y };

    if (checkCollisionWithOthers(updated)) {
      // есть коллизия, откатываем к prev
      const prev = prevWidgets[widget.id];
      if (prev) onUpdateWidget(prev);
    } else {
      // нет коллизии, обновляем prev и вызываем onUpdate
      setPrevWidgets((prev) => ({ ...prev, [widget.id]: updated }));
      onUpdateWidget(updated);
    }
  };

  const handleResizeStop = (
    widget: DashboardWidget,
    w: number,
    h: number,
    x: number,
    y: number,
  ) => {
    const updated = { ...widget, w, h, x, y };

    if (checkCollisionWithOthers(updated)) {
      const prev = prevWidgets[widget.id];
      if (prev) onUpdateWidget(prev);
    } else {
      setPrevWidgets((prev) => ({ ...prev, [widget.id]: updated }));
      onUpdateWidget(updated);
    }
  };

  // Инициализируем prevWidgets при первом рендере
  React.useEffect(() => {
    const initialPrev: Record<string, DashboardWidget> = {};
    widgets.forEach((w) => {
      initialPrev[w.id] = { ...w };
    });
    setPrevWidgets(initialPrev);
  }, [widgets]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {widgets.map((widget) => (
        <Rnd
          key={widget.id}
          size={{ width: widget.w, height: widget.h }}
          position={{ x: widget.x, y: widget.y }}
          onDragStop={(e, d) => handleDragStop(widget, d.x, d.y)}
          onResizeStop={(e, dir, ref, delta, position) => {
            const width = parseInt(ref.style.width, 10);
            const height = parseInt(ref.style.height, 10);
            handleResizeStop(widget, width, height, position.x, position.y);
          }}
          bounds="parent"
          // style={{
          //   backgroundColor: "#333",
          //   border: "1px solid #666",
          //   borderRadius: 4,
          //   color: "#fff",
          //   display: "flex",
          //   justifyContent: "center",
          //   alignItems: "center",
          //   userSelect: "none",
          // }}
          enableResizing={{
            top: true,
            right: true,
            bottom: true,
            left: true,
            topRight: true,
            bottomRight: true,
            bottomLeft: true,
            topLeft: true,
          }}
        >
          <WidgetItem widget={widget} />
        </Rnd>
      ))}
    </div>
  );
};
