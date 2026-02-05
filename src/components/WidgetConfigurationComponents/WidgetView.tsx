"use client";

import React, { useEffect } from "react";
import Box from "@mui/material/Box";
import { WidgetConfigurationHeader } from "./WidgetConfigurationHeader";
import { WidgetConfigurationSectionsComponent } from "./WidgetConfigurationComponent";
import { WidgetComponentsSidebar } from "./WidgetComponentsSidebar";
import { store } from "@/src/store/store";
import { getWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/getWidgetTemplateDraftConfigurationsAction";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { WidgetTemplateDraft } from "@/src/store/counter/widgetTemplateDraftSlice";
import { WidgetConfigurationElementsMetaValueSidebar } from "./WidgetConfigurationElementsMetaValueSidebar";
import { ComponentsSidebar } from "../CreateFlowchartBlock/CreateBlockSidebar/CreateBlockSidebar";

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
      if (widgetTemplateMappingDraftId) {
        store.dispatch(
          getWidgetTemplateDraftConfigurationsAction(
            widgetTemplateDraft.draftId,
            "MAPPING",
            widgetTemplateMappingDraftId,
          ),
        );
      } else {
        store.dispatch(
          getWidgetTemplateDraftConfigurationsAction(
            widgetTemplateDraft.draftId,
            "UI",
          ),
        );
      }
    }
  }, [widgetTemplateDraft.draftId, widgetTemplateMappingDraftId]);

  const widgetTemplateDraftConfigurations = useSelector(
    (state: State) => state.widgetTemplateDraftConfigurations,
  );

  const selectedElementId = useSelector(
    (state: State) => state.selectedElement.elementId,
  );

  return (
    <Box
      sx={{
        display: "flex",
        height: "100vh",
        minHeight: 0,
        gap: 2,
      }}
    >
      <Box
        component="main"
        sx={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        <WidgetConfigurationHeader
          name={name}
          widgetTemplateDraft={widgetTemplateDraft}
          widgetTemplateMappingDraftId={widgetTemplateMappingDraftId}
        />
        <Box
          sx={{
            flexGrow: 1,
            minHeight: 0,
            overflow: "auto",
          }}
        >
          <WidgetConfigurationSectionsComponent
            //isOpen
            //mode="CENTER"
            //onClose={() => {}}
            //type="CONFIGURATION"
            targetSection="CONFIGURATION"
            widgetTemplateMappingDraftId={widgetTemplateMappingDraftId}
            widgetTemplateDraftId={widgetTemplateDraft.draftId}
            sections={widgetTemplateDraftConfigurations.sections}
          />
        </Box>
      </Box>
      <Box
        component="aside"
        sx={{
          width: 280,
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          minHeight: "100%",
        }}
      >
        {selectedElementId ? (
          <WidgetConfigurationElementsMetaValueSidebar
            widgetTemplateDraftId={widgetTemplateDraft.draftId}
          />
        ) : (
          <ComponentsSidebar />
        )}
      </Box>
    </Box>
  );
};
