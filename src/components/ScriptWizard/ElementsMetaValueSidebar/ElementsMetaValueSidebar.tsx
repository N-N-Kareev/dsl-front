"use client";

import React from "react";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { store } from "@/src/store/store";
import { updateElementTabDraftAction } from "@/src/store/actions/ScriptBlockDraft/updateElementTabDraftAction";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { RenderField } from "../../SideBarUPD/helpers/renderMetadataValueField";

export function ElementsMetaValueSidebar() {
  const selectedElementId = useSelector(
    (state: State) => state.selectedElement.elementId,
  );

  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft,
  );

  if (!selectedElementId || !scriptBlockDraft) return null;

  const element = scriptBlockDraft.configurationSections
    .flatMap((s) => s.tabs.flatMap((t) => t.elements))
    .find((el) => el.draftId === selectedElementId);

  if (!element) return null;

  const handleChangeMetadata = (key: string, value: any) => {
    store.dispatch(
      updateElementTabDraftAction(
        scriptBlockDraft.draftId,
        element.draftId,
        element.x,
        element.y,
        element.name,
        element.width,
        element.height,
        { ...element.metadata, [key]: value },
        //element.value,
      ),
    );
  };

  const handleChangeValue = (key: string, value: any) => {
    store.dispatch(
      updateElementTabDraftAction(
        scriptBlockDraft.draftId,
        element.draftId,
        element.x,
        element.y,
        element.name,
        element.width,
        element.height,
        //element.metadata,
        { ...element.value, [key]: value },
        //undefined,
      ),
    );
  };

  console.log("Rendering ElementsMetaValueSidebar for element:", element);

  return (
    <div
      className="w-64 p-4 border-l border-gray-700 text-white flex flex-col gap-3"
      style={{ backgroundColor: "#262b34" }}
    >
      <TypographyMontserrat400
        textAlign="center"
        marginTop="15px"
        marginBottom="30px"
      >
        Element Settings
      </TypographyMontserrat400>
      METADATA
      {element?.metadata
        ? Object?.entries(element?.metadata)?.map(([key, val]) => (
            <div
              key={key}
              className="p-2 rounded hover:bg-gray-600 flex flex-col gap-2"
            >
              <TypographyMontserrat400 fontSize="14px">
                {key}
              </TypographyMontserrat400>
              <RenderField
                type={element.type}
                keyProp={key}
                value={val}
                onChange={handleChangeMetadata}
              />
            </div>
          ))
        : null}
      {/* VALUE */}
      {element?.value
        ? Object?.entries(element?.value)?.map(([key, val]) => (
            <div
              key={key}
              className="p-2 rounded hover:bg-gray-600 flex flex-col gap-2"
              // style={{ backgroundColor: "#191e26" }}
            >
              <TypographyMontserrat400 fontSize="14px">
                {key}
              </TypographyMontserrat400>
              <RenderField
                type={element.type}
                keyProp={key}
                value={val}
                onChange={handleChangeValue}
              />
            </div>
          ))
        : null}
    </div>
  );
}
