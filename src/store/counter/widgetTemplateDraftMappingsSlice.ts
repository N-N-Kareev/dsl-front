import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";

export interface WidgetTemplateDraftMappings {
  mappings: {
    draftId: string;
    sourceId: string;
    name: string;
    types: string[];
    multiple: boolean;
    twoWayBinding: boolean;
    required: boolean;
  }[];
}

export const widgetTemplateDraftMappingsSlice = createSlice({
  name: "widgetTemplateDraftMappings",
  initialState: initialState.widgetTemplateDraftMappings,
  reducers: {
    getWidgetTemplateDraftMappings: (
      state,
      action: PayloadAction<WidgetTemplateDraftMappings>,
    ) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    updateWidgetTemplateDraftMappings: (
      state,
      action: PayloadAction<WidgetTemplateDraftMappings>,
    ) => {
      const { payload } = action;
      return (state = { ...payload });
    },
  },
});

export const widgetTemplateDraftMappingsActions =
  widgetTemplateDraftMappingsSlice.actions;
