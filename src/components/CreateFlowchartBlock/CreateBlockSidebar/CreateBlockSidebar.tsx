// Sidebar.tsx (исправленный)
import React, { useRef, useEffect } from "react";
import { useDrag } from "react-dnd";
import { ElementType } from "../types/types";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { useSelector } from "react-redux";
import { RooteState } from "@/src/store/store";

export const ComponentsSidebar = () => {
  const components = useSelector(
    (state: RooteState) => state.grapeComponents.components,
  );

  console.log("!!!!COMPONENTS:::::::", components);

  return (
    <div className="w-40 p-4 border-r border-gray-700 bg-gray-900 text-white">
      <TypographyMontserrat400 textAlign="center">
        Components
      </TypographyMontserrat400>
      {components.map((comp) => (
        <li key={comp.id || comp.type}>
          <DraggableItem key={comp.id} item={comp} />
        </li>
      ))}
    </div>
  );
};

const DraggableItem = ({ item }: { item: any }) => {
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
      className="cursor-move p-2 mt-2 bg-gray-700 rounded hover:bg-gray-600"
    >
      {item.type}
    </div>
  );
};
