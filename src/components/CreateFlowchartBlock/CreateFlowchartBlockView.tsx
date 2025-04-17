import React, { useState, useEffect } from "react";
import { CreateFlowchartHeader } from "./CreateBlockHeader/CreateFlowchartHeader";
import { Sidebar } from "./CreateBlockSidebar/CreateBlockSidebar";
import { Block } from "./Blockt/Block";
import { BlockData, ElementType, BlockSection, BlockTab } from "./types/types";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { v4 as uuidv4 } from "uuid";
import { SettingSidebar } from "./SettingSideBar/SettingSidebar";
import { ConfigModeModal } from "./ConfigModeModel/ConfigModeModel";
import { ConfigurationModalSidebar } from "./ConfigurationModalSidebar/ConfigurationModalSidebar";

export const CreateFlowchartBlockView = ({
  create,
  name,
}: {
  create?: boolean;
  name: string;
}) => {
  // Инициализация начального блока
  const initialBlock: BlockData = {
    id: uuidv4(),
    type: "BLOCK",
    title: name || "No name",
    description: "Some inf",
    icon: "📦",
    content: {},
    fileVersion: "1.0.0",
    io: [
      {
        id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
        index: 0,
        type: "INPUT",
        color: "#000000",
        label: "INPUT_1",
        fileVersion: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      },
    ],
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
  const [showSettingSidebar, setShowSettingSidebar] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [configMode, setConfigMode] = useState<"RIGHT" | "CENTER">("CENTER");
  const [showConfigSidebar, setShowConfigSidebar] = useState(false);

  const toggleSettingSidebar = () => {
    setShowSettingSidebar((prev) => !prev);
  };

  const addElement = (el: ElementType) => {
    console.log("add el:", el);

    setBlockData((prevBlockData) => {
      const newBlock = { ...prevBlockData };
      const elements = newBlock.blockSections[0]?.tabs[0]?.elements ?? [];

      elements.push(el);

      newBlock.blockSections[0].tabs[0].elements = elements;
      return newBlock;
    });
  };

  const updateElements = (updated: ElementType[]) => {
    setBlockData((prevBlockData) => {
      const newBlock = { ...prevBlockData };

      if (newBlock.blockSections[0] && newBlock.blockSections[0].tabs[0]) {
        newBlock.blockSections[0].tabs[0].elements = updated;
      }

      return newBlock;
    });
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex h-full gap">
        <div className="flex flex-col w-full shrink">
          <CreateFlowchartHeader name={name || "Unknown"} create={create} />
          <div className="h-full flex items-center justify-center">
            <Block
              block={blockData}
              onDropElement={addElement}
              onUpdateElements={updateElements}
              toggleSettingSidebar={toggleSettingSidebar}
              onOpenModal={() => setShowModal(true)}
            />
          </div>
        </div>
        <ConfigurationModalSidebar
          isOpen={showConfigSidebar}
          mode={configMode}
          onClose={() => setShowConfigSidebar(false)}
          configurationSections={blockData.configurationSections}
          onUpdateConfigurationSections={(updatedSections) =>
            setBlockData((prev) => ({
              ...prev,
              configurationSections: updatedSections,
            }))
          }
        />

        {showSettingSidebar && (
          <div
            style={{
              minWidth: "14vw",
              maxHeight: "94vh",
              overflowY: "auto",
            }}
          >
            <SettingSidebar
              data={blockData}
              onUpdate={(updated) => setBlockData(updated)}
              showConfig={showConfigSidebar}
              onToggleConfig={() => setShowConfigSidebar((prev) => !prev)}
            />
          </div>
        )}
        <Sidebar />
        <ConfigModeModal
          isOpen={showModal}
          mode={configMode}
          onChangeMode={setConfigMode}
          onClose={() => setShowModal(false)}
        />
      </div>
    </DndProvider>
  );
};
