import { useState } from "react";
import { BlockElement, WidgetTemplate } from "../types/types";

export const Block = () => {
  const [elements, setElements] = useState<BlockElement[]>([]);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const raw = e.dataTransfer.getData("application/json");

    if (!raw) return;

    const data: WidgetTemplate = JSON.parse(raw);

    const newElement: BlockElement = {
      id: crypto.randomUUID(),
      type: data.type,
      name: data.name,
      x: 0,
      y: 0,
      width: 100,
      height: 30,
    };

    setElements((prev) => [...prev, newElement]);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  return (
    <div
      className="w-[400px] h-[100px] bg-white shadow-md relative p-2 overflow-hidden"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      {elements.map((el) => (
        <div
          key={el.id}
          className="absolute p-1 bg-blue-200 text-xs border"
          style={{
            left: el.x,
            top: el.y,
            width: el.width,
            height: el.height,
          }}
        >
          {el.type}
        </div>
      ))}
    </div>
  );
};
