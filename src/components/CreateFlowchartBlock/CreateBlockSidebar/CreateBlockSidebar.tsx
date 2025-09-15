// Sidebar.tsx (исправленный)
import React, { useRef, useEffect } from "react";
import { useDrag } from "react-dnd";
import { ElementType } from "../types/types";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { useDispatch, useSelector } from "react-redux";
import { RooteState } from "@/src/store/store";
import {
  setGrapeComponents,
  UIComponent,
} from "@/src/store/slices/grapeComponents.clice";
import { components } from "@/app/(create-script-wizard)/data/elements";
import { typeMap } from "../../ScriptWizard/config/componentTypes";

const getIcon = (iconText: string) => {
  if (!iconText) return null;

  return (
    <span
      className="inline-flex items-center justify-center"
      dangerouslySetInnerHTML={{ __html: iconText }}
    />
  );
};

export const ComponentsSidebar = () => {
  const dispatch = useDispatch();
  const componentsArr = useSelector(
    (state: RooteState) => state.grapeComponents.components,
  );

  console.log("Компоненты из стора:", componentsArr);

  useEffect(() => {
    dispatch(setGrapeComponents(components));
  }, [components, dispatch]);

  const filteredComponents = componentsArr.filter((comp) =>
    Object.keys(typeMap).includes(comp.type),
  );

  return (
    <div
      className="w-50 p-4 border-r border-gray-700"
      style={{ backgroundColor: "#262b34" }}
    >
      <TypographyMontserrat400
        textAlign="center"
        marginTop="15px"
        marginBottom="50px"
      >
        Components
      </TypographyMontserrat400>
      {filteredComponents.map((comp) => (
        <div key={comp.id || comp.type}>
          <DraggableItem key={comp.id} item={comp} />
        </div>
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
      className="cursor-move p-2 mt-2 bg-gray-700 rounded hover:bg-gray-600 flex items-center"
      style={{ backgroundColor: "#191e26" }}
    >
      <span className="flex-shrink-0" style={{ width: 24, height: 24 }}>
        {getIcon((item as UIComponent).icon)}
      </span>
      <span className="ml-2">{item.type}</span>
    </div>
  );
};
