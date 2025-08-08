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

  console.log("ScriptWizardBlock", scriptBlockDraft);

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
    <div className="flex w-full">
      <div style={{ height: "100vw" }}>
        <ConfigurationSectionsComponent
          configurationSections={scriptBlockDraft?.blockSections || null}
          scriptBlockDraftId={scriptBlockDraft?.draftId}
          // onUpdateConfigurationSections={(updatedSections) =>
          //   setBlockData((prev) =>
          //     prev
          //       ? {
          //           ...prev,
          //           blockSections: updatedSections,
          //         }
          //       : prev,
          //   )
          // }
        />
      </div>
    </div>
  );
}
