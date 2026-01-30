import React, { useState, useEffect } from "react";
import { CreateFlowchartHeader } from "./CreateBlockHeader/CreateFlowchartHeader";
import { ComponentsSidebar } from "./CreateBlockSidebar/CreateBlockSidebar";
import { Block } from "./Blockt/Block";
import { DropElement } from "./types/types";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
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
import { ConfigurationSectionsComponent } from "../ScriptWizard/ScriptConfigComponent/ScriptConfigComponent";
import { ConfigurationSectionsSidebar } from "./ConfigurationSectionsSidebar/ConfigurationSectionsSidebar";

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
  const [blockData, setBlockData] =
    useState<ScriptBlockDraft>(scriptBlockDraft);

  useEffect(() => {
    setBlockData(scriptBlockDraft);
  }, [scriptBlockDraft]);
  const [showSettingSidebar, setShowSettingSidebar] = useState(false);
  const [configMode, setConfigMode] = useState<"RIGHT" | "CENTER">("CENTER");
  const [showModeModal, setShowModeModal] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  const toggleSettingSidebar = () => {
    setShowSettingSidebar((prev) => !prev);
  };

  const addElement = (el: DropElement) => {
    store.dispatch(
      putConfElementAction(
        scriptBlockDraft.draftId,
        scriptBlockDraft.blockSections[0].tabs[0].draftId,
        el.type,
        // el.text,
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
            el.y,
            el.x,
            el.name,
            el.width,
            el.height,
            el.metadata.text,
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
              onOpenModal={() => setShowModeModal(true)}
              openConfiguration={() => {}}
            />
          </div>
        </div>
        {/* <ConfigurationModalSidebar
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
        /> */}
        {/* <ConfigurationSectionsComponent
          sections={scriptBlockDraft?.configurationSections || null}
          scriptBlockDraftId={scriptBlockDraft?.draftId}
          onClose={() => setShowConfigSidebar(false)}
          mode="CENTER"
          type="CONFIGURATION"
          isOpen={showConfigSidebar}
          targetSection="CONFIGURATION"
        />*/}
        {configMode === "CENTER" && (
          <ConfigurationSectionsComponent
            sections={scriptBlockDraft?.configurationSections || null}
            scriptBlockDraftId={scriptBlockDraft?.draftId}
            onClose={() => setShowConfig(false)}
            mode={configMode}
            type="CONFIGURATION"
            isOpen={showConfig}
            targetSection="CONFIGURATION"
          />
        )}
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
            />
          </div>
        )}
        <div className="flex flex-row shrink min-h-0">
          {configMode === "RIGHT" && (
            <ConfigurationSectionsSidebar
              sections={scriptBlockDraft?.configurationSections || null}
              scriptBlockDraftId={scriptBlockDraft?.draftId}
              onClose={() => setShowConfig(false)}
              mode={configMode}
              type="CONFIGURATION"
              isOpen={showConfig}
              targetSection="CONFIGURATION"
            />
          )}
          <ComponentsSidebar />
        </div>
        <ConfigModeModal
          isOpen={showModeModal}
          mode={configMode}
          onChangeMode={setConfigMode}
          onClose={() => setShowModeModal(false)}
          onOk={() => {
            setShowModeModal(false);
            setShowConfig(true);
          }}
        />
      </div>
    </DndProvider>
  );
};
