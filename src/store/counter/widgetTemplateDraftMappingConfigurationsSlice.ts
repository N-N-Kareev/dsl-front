import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { WidgetConfigurationDraft } from "./widgetDraftConfigurationsSlice";

export const widgetTemplateDraftMappingConfigurationsSlice = createSlice({
  name: "widgetTemplateDraftMappingConfigurations",
  initialState: initialState.widgetTemplateDraftMappingConfigurations,
  reducers: {
    getWidgetTemplateDraftMappingConfigurations: (
      state,
      action: PayloadAction<WidgetConfigurationDraft>,
    ): WidgetConfigurationDraft => {
      const { payload } = action;
      return (state = payload);
    },
    updateConfigurationValueWidgetTemplateDraftMappingConfigurations: (
      state,
      action: PayloadAction<WidgetConfigurationDraft>,
    ): WidgetConfigurationDraft => {
      const { payload } = action;
      return (state = payload);
    },
  },
});

export const {
  getWidgetTemplateDraftMappingConfigurations,
  updateConfigurationValueWidgetTemplateDraftMappingConfigurations,
} = widgetTemplateDraftMappingConfigurationsSlice.actions;
