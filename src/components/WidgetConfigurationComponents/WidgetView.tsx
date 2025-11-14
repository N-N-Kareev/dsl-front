"use client";

import React, { useEffect } from "react";
import { WidgetConfigurationHeader } from "./WidgetConfigurationHeader";
import { WidgetConfigurationSectionsComponent } from "./WidgetConfigurationComponent";
import { WidgetComponentsSidebar } from "./WidgetComponentsSidebar";
import { store } from "@/src/store/store";
import { getWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/getWidgetTemplateDraftConfigurationsAction";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { WidgetTemplateDraft } from "@/src/store/counter/widgetTemplateDraftSlice";
import { WidgetConfigurationElementsMetaValueSidebar } from "./WidgetConfigurationElementsMetaValueSidebar";

export const WidgetView = ({
  name,
  widgetTemplateDraft,
  widgetTemplateMappingDraftId,
}: {
  name: string;
  widgetTemplateMappingDraftId?: string;
  widgetTemplateDraft: WidgetTemplateDraft;
}) => {
  useEffect(() => {
    if (widgetTemplateDraft.draftId) {
      console.log("widgetTemplateDraftId", widgetTemplateDraft.draftId);

      store.dispatch(
        getWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraft.draftId,
          widgetTemplateMappingDraftId ? "MAPPING" : "UI",
          widgetTemplateMappingDraftId,
        ),
      );
    }
  }, [widgetTemplateDraft.draftId, widgetTemplateMappingDraftId]);

  const widgetTemplateDraftConfigurations = useSelector(
    (state: State) => state.widgetTemplateDraftConfigurations,
  );

  const selectedElementId = useSelector(
    (state: State) => state.selectedElement.elementId,
  );

  console.log(
    "widgetTemplateDraftConfigurations",
    widgetTemplateDraftConfigurations,
  );

  return (
    <div className="flex h-full gap-2">
      <div className="flex flex-col w-full shrink">
        <WidgetConfigurationHeader
          name={name}
          widgetTemplateDraft={widgetTemplateDraft}
          widgetTemplateMappingDraftId={widgetTemplateMappingDraftId}
        />
        <div className="grow h-full">
          <WidgetConfigurationSectionsComponent
            isOpen
            mode="CENTER"
            onClose={() => {}}
            type="CONFIGURATION"
            targetSection="CONFIGURATION"
            widgetTemplateMappingDraftId={widgetTemplateMappingDraftId}
            widgetTemplateDraftId={widgetTemplateDraft.draftId}
            sections={widgetTemplateDraftConfigurations.sections}
          />
        </div>
      </div>
      <div className="flex flex-row h-full shrink">
        {selectedElementId ? (
          <WidgetConfigurationElementsMetaValueSidebar
            widgetTemplateDraftId={widgetTemplateDraft.draftId}
          />
        ) : (
          <WidgetComponentsSidebar />
        )}
      </div>
    </div>
  );
};
