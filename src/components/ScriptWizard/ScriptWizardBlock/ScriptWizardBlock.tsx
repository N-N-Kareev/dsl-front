"use client";

import React, { useEffect, useState } from "react";
import { ConfigurationSectionsComponent } from "../ScriptConfigComponent/ScriptConfigComponent";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { ScriptBlockDraft } from "@/src/store/counter/scriptBlockDraftSlice";

export default function ScriptWizardBlock() {
  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft,
  );

  const [blockData, setBlockData] = useState<ScriptBlockDraft | null>(
    scriptBlockDraft,
  );

  useEffect(() => {
    if (!scriptBlockDraft) return;
    setBlockData(scriptBlockDraft);
  }, [scriptBlockDraft]);

  if (!blockData) {
    return <div>Loading...</div>;
  }

  return (
    <div
      className="flex flex-1 center overflow-auto p-4"
      style={{ maxHeight: "100vh", maxWidth: "50vw", margin: "auto" }}
    >
      <ConfigurationSectionsComponent
        sections={scriptBlockDraft?.configurationSections || null}
        scriptBlockDraftId={scriptBlockDraft?.draftId}
        mode="SCRIPT_WIZARD"
        type="BLOCK"
        targetSection="CONFIGURATION"
      />
    </div>
  );
}
