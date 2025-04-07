"use client";

import React, { useState } from "react";
import { CreateFlowchartHeader } from "./CreateBlockHeader/CreateFlowchartHeader";
import { Sidebar } from "./CreateBlockSidebar/CreateBlockSidebar";
import { Block } from "./Blockt/Block";
import { BlockData, ElementType, BlockSection, BlockTab } from "./types/types";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { v4 as uuidv4 } from "uuid";

export const CreateFlowchartBlockView = ({
  create,
  name,
}: {
  create?: boolean;
  name: string;
}) => {
  // инициализация начального блока
  const initialBlock: BlockData = {
    id: uuidv4(),
    type: "FLOWCHART",
    title: name || "Без названия",
    description: "Сюда можно перетаскивать элементы",
    icon: "📦",
    content: {},
    fileVersion: "1.0.0",
    io: [],
    blockSections: [
      {
        id: uuidv4(),
        type: "CANVAS",
        index: 0,
        name: "Main Section",
        columns: 1,
        rows: 1,
        tabs: [
          {
            id: uuidv4(),
            index: 0,
            name: "Tab 1",
            elements: [],
          },
        ],
      },
    ],
    configurationSections: [],
  };

  const [blockData, setBlockData] = useState<BlockData>(initialBlock);

  const addElement = (el: ElementType) => {
    const newBlock = { ...blockData };
    const elements = newBlock.blockSections[0]?.tabs[0]?.elements ?? [];

    elements.push(el);
    setBlockData(newBlock);
  };

  const updateElements = (updated: ElementType[]) => {
    const newBlock = { ...blockData };
    if (newBlock.blockSections[0] && newBlock.blockSections[0].tabs[0]) {
      newBlock.blockSections[0].tabs[0].elements = updated;
    }
    setBlockData(newBlock);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex h-full gap-2">
        <div className="flex flex-col w-full shrink">
          <CreateFlowchartHeader name={name || "Unknown"} create={create} />
          <div className="h-full flex items-center justify-center">
            <Block
              block={blockData}
              onDropElement={addElement}
              onUpdateElements={updateElements}
            />
          </div>
        </div>
        <Sidebar />
      </div>
    </DndProvider>
  );
};
