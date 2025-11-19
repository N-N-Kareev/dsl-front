"use client";

import React from "react";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { store } from "@/src/store/store";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { updateElementOnTabWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/updateElementOnTabWidgetTemplateDraftConfigurationsAction";
import { RenderField } from "../SideBarUPD/helpers/renderMetadataValueField";

export function WidgetConfigurationElementsMetaValueSidebar({
  widgetTemplateDraftId,
}: {
  widgetTemplateDraftId: string;
}) {
  const selectedElementId = useSelector(
    (state: State) => state.selectedElement.elementId,
  );

  const widgetTemplateDraftConfigurations = useSelector(
    (state: State) => state.widgetTemplateDraftConfigurations,
  );

  if (!selectedElementId || !widgetTemplateDraftConfigurations) return null;

  const element = widgetTemplateDraftConfigurations.sections
    .flatMap((s) => s.tabs.flatMap((t) => t.elements))
    .find((el) => el.draftId === selectedElementId);

  if (!element) return null;

  const handleChangeMetadata = (key: string, value: any) => {
    store.dispatch(
      updateElementOnTabWidgetTemplateDraftConfigurationsAction(
        widgetTemplateDraftId,
        element.draftId,
        { ...element.metadata, [key]: value },
        element.name,
        element.x,
        element.y,
        element.width,
        element.height,
        element.value,
      ),
    );
  };

  const handleChangeValue = (key: string, value: any) => {
    store.dispatch(
      updateElementOnTabWidgetTemplateDraftConfigurationsAction(
        widgetTemplateDraftId,
        element.draftId,
        element.metadata,
        element.name,
        element.x,
        element.y,
        element.width,
        element.height,
        { ...element.value, [key]: value },
      ),
    );
  };

  return (
    <div
      className="p-4 border-l border-gray-700 text-white flex flex-col gap-3"
      style={{ backgroundColor: "#262b34", height: "100%", width: "280px" }}
    >
      <TypographyMontserrat400
        textAlign="center"
        marginTop="15px"
        marginBottom="30px"
      >
        Element Settings
      </TypographyMontserrat400>
      {Object.entries(element.metadata).map(([key, val]) => (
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
            onChange={(newVal) => handleChangeMetadata(key, newVal)}
          />
        </div>
      ))}
      {Object.entries(element.value).map(([key, val]) => (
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
            onChange={(newVal) => handleChangeValue(key, newVal)}
          />
        </div>
      ))}
    </div>
  );
}
