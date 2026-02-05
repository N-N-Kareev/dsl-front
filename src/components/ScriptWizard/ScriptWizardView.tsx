"use client";

import React from "react";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { ScriptWizardSubHeader } from "@/src/components/AllSubHeaders/ScriptWizardSubHeader/ScriptWizardSubHeader";
import { ComponentsSidebar } from "@/src/components/CreateFlowchartBlock/CreateBlockSidebar/CreateBlockSidebar";
import { HTML5Backend } from "react-dnd-html5-backend";
import { DndProvider } from "react-dnd";
import ScriptWizardBlock from "./ScriptWizardBlock/ScriptWizardBlock";
import { ElementsMetaValueSidebar } from "./ElementsMetaValueSidebar/ElementsMetaValueSidebar";

export default function ScriptWizardView() {
  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  const selectedElementId = useSelector(
    (state: State) => state.selectedElement.elementId,
  );

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-row h-screen overflow-hidden">
        <div className="flex flex-col w-full overflow-hidden">
          <ScriptWizardSubHeader
            name={scriptDraft.name || ""}
            scriptDraft={scriptDraft}
          />
          <div className="flex flex-1 overflow-hidden min-h-0">
            <ScriptWizardBlock />
          </div>
        </div>
        <div className="flex flex-row shrink min-h-0">
          {selectedElementId ? (
            <ElementsMetaValueSidebar />
          ) : (
            <ComponentsSidebar />
          )}
        </div>
      </div>
    </DndProvider>
  );
}
