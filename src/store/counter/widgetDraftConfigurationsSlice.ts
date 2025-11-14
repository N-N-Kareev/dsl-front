import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { WidgetConfiguration } from "./widgetConfigurationsSlice";

export const widgetDraftConfigurationsSlice = createSlice({
  name: "widgetDraftConfigurations",
  initialState: initialState.widgetDraftConfigurations,
  reducers: {
    getWidgetDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfiguration>,
    ): WidgetConfiguration => {
      const { payload } = action;
      return (state = payload);
    },
    updateConfigurationValueWidgetDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfiguration>,
    ): WidgetConfiguration => {
      const { payload } = action;
      return (state = payload);
    },
  },
});

export const {
  getWidgetDraftConfigurations,
  updateConfigurationValueWidgetDraftConfigurations,
} = widgetDraftConfigurationsSlice.actions;
