import React from "react";
import GridLayout, { Layout } from "react-grid-layout";
import WidgetTemplateGrid from "../WidgetTemplateGrid/WidgetTemplateGrid";

interface WidgetGridLayoutProps {
  widgets: any[];
  cellSize: number;
  onLayoutChange?: (updatedWidgets: any[]) => void;
}

const WidgetGridLayout: React.FC<WidgetGridLayoutProps> = ({
  widgets,
  cellSize,
  onLayoutChange,
}) => {
  const layout: Layout[] = widgets.map((widget) => ({
    i: widget.id,
    x: widget.x,
    y: widget.y,
    w: widget.w,
    h: widget.h,
  }));

  const handleLayoutChange = (newLayout: Layout[]) => {
    const updatedWidgets = widgets.map((widget) => {
      const updated = newLayout.find((l) => l.i === widget.id);
      return updated
        ? {
            ...widget,
            x: updated.x,
            y: updated.y,
            w: updated.w,
            h: updated.h,
          }
        : widget;
    });

    console.log("📦 Updated widgets layout:", updatedWidgets);
    onLayoutChange?.(updatedWidgets);
  };

  return (
    <GridLayout
      className="layout"
      layout={layout}
      cols={12}
      rowHeight={cellSize}
      width={cellSize * 12}
      margin={[10, 10]}
      isDraggable={true}
      isResizable={true}
      onLayoutChange={handleLayoutChange}
      compactType={null}
      preventCollision={false}
    >
      {widgets.map((widget) => (
        <div key={widget.id}>
          <WidgetTemplateGrid widget={widget} cellSize={cellSize} />
        </div>
      ))}
    </GridLayout>
  );
};

export default WidgetGridLayout;
