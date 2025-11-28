import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { ComponentType } from "@/src/components/WidgetConfigurationComponents/config/componentTypes";
import { WidgetConfiguration } from "./widgetConfigurationsSlice";

export interface ElementDraft {
  draftId: string;
  sourceId: string;
  type: ComponentType;
  metadata: {};
  value: any;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}
export interface TabDraft {
  draftId: string;
  sourceId: string;
  index: number;
  name: string;
  elements: ElementDraft[];
}
export interface SectionDraft {
  draftId: string;
  sourceId: string;
  type: "UI" | "FILTER" | "MAPPING";
  index: number;
  name: string;
  columns: number;
  rows: number;
  tabs: TabDraft[];
}
export interface WidgetConfigurationDraft {
  sections: SectionDraft[];
}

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
