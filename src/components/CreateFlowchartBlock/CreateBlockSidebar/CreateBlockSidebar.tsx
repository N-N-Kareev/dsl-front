import { WidgetTemplate } from "../types/types";

const widgets: WidgetTemplate[] = [
  { type: "LABEL", name: "Label" },
  { type: "INPUT", name: "Input" },
];

export const Sidebar = () => {
  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    widget: WidgetTemplate,
  ) => {
    e.dataTransfer.setData("application/json", JSON.stringify(widget));
  };

  return (
    <div className="w-40 p-2 bg-gray-800 text-white flex flex-col gap-2">
      {widgets.map((w) => (
        <div
          key={w.type}
          draggable
          onDragStart={(e) => handleDragStart(e, w)}
          className="p-2 bg-gray-600 rounded cursor-move"
        >
          {w.name}
        </div>
      ))}
    </div>
  );
};
