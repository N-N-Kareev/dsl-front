// Sidebar.tsx (исправленный)
import React, { useRef, useEffect } from "react";
import { useDrag } from "react-dnd";
import { ElementType } from "../types/types";

const sidebarItems: Omit<ElementType, "x" | "y">[] = [
  {
    id: "label1",
    type: "LABEL",
    name: "Label",
    width: 100,
    height: 40,
    metadata: {},
    value: {},
    fileVersion: "1.0.0",
    scriptInstanceConfSourceId: "",
    scriptInstanceConfDraftId: "",
    scriptInstanceConfId: "",
    scriptInstanceFileVersionId: "",
  },
  {
    id: "chart1",
    type: "CHART",
    name: "Chart",
    width: 200,
    height: 100,
    metadata: {},
    value: {},
    fileVersion: "1.0.0",
    scriptInstanceConfSourceId: "",
    scriptInstanceConfDraftId: "",
    scriptInstanceConfId: "",
    scriptInstanceFileVersionId: "",
  },
];

export const Sidebar = () => {
  return (
    <div className="w-40 p-4 border-r border-gray-700 bg-gray-900 text-white">
      <h3 className="text-sm font-bold mb-4">Components</h3>
      {sidebarItems.map((item) => (
        <DraggableItem key={item.id} item={item} />
      ))}
    </div>
  );
};

const DraggableItem = ({ item }: { item: Omit<ElementType, "x" | "y"> }) => {
  const ref = useRef<HTMLDivElement>(null);

  const [, drag] = useDrag(() => ({
    type: "ELEMENT",
    item,
  }));

  useEffect(() => {
    if (ref.current) {
      drag(ref.current);
    }
  }, [drag]);

  return (
    <div
      ref={ref}
      className="cursor-move p-2 mb-2 bg-gray-700 rounded hover:bg-gray-600"
    >
      {item.type}
    </div>
  );
};
