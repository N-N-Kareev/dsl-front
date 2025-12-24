import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { WidgetConfiguration } from "./widgetConfigurationsSlice";

export const widgetTemplateMappingConfigurationsSlice = createSlice({
  name: "widgetTemplateMappingConfigurations",
  initialState: initialState.widgetTemplateMappingConfigurations,
  reducers: {
    getWidgetTemplateMappingConfigurations: (
      state,
      action: PayloadAction<WidgetConfiguration>,
    ): WidgetConfiguration => {
      const { payload } = action;
      return (state = payload);
    },
    updateConfigurationValueWidgetTemplateMappingConfigurations: (
      state,
      action: PayloadAction<WidgetConfiguration>,
    ): WidgetConfiguration => {
      const { payload } = action;
      return (state = payload);
    },
  },
});

export const {
  getWidgetTemplateMappingConfigurations,
  updateConfigurationValueWidgetTemplateMappingConfigurations,
} = widgetTemplateMappingConfigurationsSlice.actions;
