import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { WidgetConfiguration } from "./widgetConfigurationsSlice";

export const widgetMappingDraftConfigurationsSlice = createSlice({
  name: "widgetMappingDraftConfigurations",
  initialState: initialState.widgetMappingDraftConfigurations,
  reducers: {
    getWidgetMappingDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfiguration>,
    ): WidgetConfiguration => {
      const { payload } = action;
      return (state = payload);
    },
    updateConfigurationValueWidgetMappingDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfiguration>,
    ): WidgetConfiguration => {
      const { payload } = action;
      return (state = payload);
    },
  },
});

export const {
  getWidgetMappingDraftConfigurations,
  updateConfigurationValueWidgetMappingDraftConfigurations,
} = widgetMappingDraftConfigurationsSlice.actions;
