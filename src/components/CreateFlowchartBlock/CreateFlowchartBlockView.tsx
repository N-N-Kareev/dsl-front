import React, { useState, useEffect } from "react";
import { CreateFlowchartHeader } from "./CreateBlockHeader/CreateFlowchartHeader";
import { Sidebar } from "./CreateBlockSidebar/CreateBlockSidebar";
import { Block } from "./Blockt/Block";
import {
  BlockData,
  ElementType,
  BlockSection,
  BlockTab,
  DropElement,
} from "./types/types";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { v4 as uuidv4 } from "uuid";
import { SettingSidebar } from "./SettingSideBar/SettingSidebar";
import { ConfigModeModal } from "./ConfigModeModel/ConfigModeModel";
import { ConfigurationModalSidebar } from "./ConfigurationModalSidebar/ConfigurationModalSidebar";
import {
  ScriptBlockDraft,
  TabElement,
} from "@/src/store/counter/scriptBlockDraftSlice";
import { store } from "@/src/store/store";
import { putConfElementAction } from "@/src/store/actions/ScriptBlockDraft/putConfElementAction";
import { updateElementTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateElementTabDraftAction";

export const CreateFlowchartBlockView = ({
  create,
  name,
  scriptBlockDraft,
  scriptDraftId,
}: {
  create?: boolean;
  name: string;
  scriptBlockDraft: ScriptBlockDraft;
  scriptDraftId: string;
}) => {
  // Инициализация начального блока
  // const initialBlock: BlockData = {
  //   id: uuidv4(),
  //   type: "BLOCK",
  //   title: name || "No name",
  //   description: "Some inf",
  //   icon: "📦",
  //   content: {},
  //   fileVersion: "1.0.0",
  //   io: [
  //     {
  //       id: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //       index: 0,
  //       type: "INPUT",
  //       color: "#000000",
  //       label: "INPUT_1",
  //       fileVersion: "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  //     },
  //   ],
  //   blockSections: [
  //     {
  //       id: uuidv4(),
  //       type: "CANVAS",
  //       index: 0,
  //       name: "Main Section",
  //       columns: 1,
  //       rows: 1,
  //       tabs: [
  //         {
  //           id: uuidv4(),
  //           index: 0,
  //           name: "Tab 1",
  //           elements: [],
  //         },
  //       ],
  //     },
  //   ],
  //   configurationSections: [],
  // };

  const [blockData, setBlockData] =
    useState<ScriptBlockDraft>(scriptBlockDraft);

  useEffect(() => {
    setBlockData(scriptBlockDraft);
  }, [scriptBlockDraft]);
  const [showSettingSidebar, setShowSettingSidebar] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [configMode, setConfigMode] = useState<"RIGHT" | "CENTER">("CENTER");
  const [showConfigSidebar, setShowConfigSidebar] = useState(false);

  const toggleSettingSidebar = () => {
    setShowSettingSidebar((prev) => !prev);
  };

  const addElement = (el: DropElement) => {
    // setBlockData((prevBlockData) => {
    //   const newBlock = { ...prevBlockData };
    //   const elements = newBlock.blockSections[0]?.tabs[0]?.elements ?? [];
    //   elements.push(el);
    //   newBlock.blockSections[0].tabs[0].elements = elements;
    //   return newBlock;
    // });

    store.dispatch(
      putConfElementAction(
        scriptBlockDraft.draftId,
        scriptBlockDraft.blockSections[0].tabs[0].draftId,
        el.type,
        el.text,
        el.name,
        el.x,
        el.y,
        el.width,
        el.height,
      ),
    );
  };

  let updateTimeout: ReturnType<typeof setTimeout>;

  const updateElements = (updated: TabElement[]) => {
    // этот кусок кода нужен, чтобы было видно куда перетаскивается элемент перед отправкой координат на сервер
    setBlockData((prevBlockData) => {
      const newBlock = {
        ...prevBlockData,
        blockSections: prevBlockData.blockSections.map(
          (section, sectionIndex) =>
            sectionIndex === 0
              ? {
                  ...section,
                  tabs: section.tabs.map((tab, tabIndex) =>
                    tabIndex === 0 ? { ...tab, elements: updated } : tab,
                  ),
                }
              : section,
        ),
      };

      return newBlock;
    });

    if (updateTimeout) {
      clearTimeout(updateTimeout);
    }

    updateTimeout = setTimeout(() => {
      updated.forEach((el) => {
        store.dispatch(
          updateElementTabDraftAction(
            scriptBlockDraft.draftId,
            el.draftId,
            el.metadata.text,
            el.name,
            el.x,
            el.y,
            el.width,
            el.height,
          ),
        );
      });
    }, 300);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex h-full gap">
        <div className="flex flex-col w-full shrink">
          <CreateFlowchartHeader
            name={name || "Unknown"}
            create={create}
            scriptDraftId={scriptDraftId}
          />
          <div className="h-full flex items-center justify-center">
            <Block
              scriptBlockDraft={blockData}
              onDropElement={addElement}
              onUpdateElements={updateElements}
              toggleSettingSidebar={toggleSettingSidebar}
              onOpenModal={() => setShowModal(true)}
            />
          </div>
        </div>
        <ConfigurationModalSidebar
          scriptBlockDraftId={scriptBlockDraft.draftId}
          isOpen={showConfigSidebar}
          mode={configMode}
          onClose={() => setShowConfigSidebar(false)}
          configurationSections={blockData.blockSections}
          onUpdateConfigurationSections={(updatedSections) =>
            setBlockData((prev) => ({
              ...prev,
              configurationSections: updatedSections,
            }))
          }
        />
        {showSettingSidebar && blockData && (
          <div
            style={{
              minWidth: "14vw",
              maxHeight: "94vh",
              overflowY: "auto",
            }}
          >
            <SettingSidebar
              scriptDraftId={scriptDraftId}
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
