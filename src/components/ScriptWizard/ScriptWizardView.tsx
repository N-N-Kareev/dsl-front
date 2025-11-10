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
import { maxHeight } from "@mui/system";

export default function ScriptWizardView() {
  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  const selectedElementId = useSelector(
    (state: State) => state.selectedElement.elementId,
  );

  console.log("Selected: ", selectedElementId);

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex flex-row h-full shrink overflow-auto">
        <div className="flex flex-col w-full">
          <ScriptWizardSubHeader
            name={scriptDraft.name || ""}
            create={false}
            scriptDraftId={scriptDraft.draftId}
          />
          <div className="overflow-auto">
            <ScriptWizardBlock />
          </div>
        </div>
        <div className="flex flex-row h-full shrink">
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
