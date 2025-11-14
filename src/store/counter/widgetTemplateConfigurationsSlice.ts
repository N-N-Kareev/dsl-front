import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { WidgetConfiguration } from "./widgetConfigurationsSlice";

export const widgetTemplateConfigurationsSlice = createSlice({
  name: "widgetTemplateConfigurations",
  initialState: initialState.widgetTemplateConfigurations,
  reducers: {
    getWidgetTemplateConfigurations: (
      state,
      action: PayloadAction<WidgetConfiguration>,
    ): WidgetConfiguration => {
      const { payload } = action;
      return (state = payload);
    },
    updateConfigurationValueWidgetTemplateConfigurations: (
      state,
      action: PayloadAction<WidgetConfiguration>,
    ): WidgetConfiguration => {
      const { payload } = action;
      return (state = payload);
    },
  },
});

export const {
  getWidgetTemplateConfigurations,
  updateConfigurationValueWidgetTemplateConfigurations,
} = widgetTemplateConfigurationsSlice.actions;
