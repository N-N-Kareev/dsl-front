import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { ComponentType } from "@/src/components/WidgetConfigurationComponents/config/componentTypes";

export interface Element {
  draftId: string;
  sourceId: string;
  type: ComponentType;
  metadata: {};
  value: {};
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}
export interface Tab {
  draftId: string;
  sourceId: string;
  index: number;
  name: string;
  elements: Element[];
}
export interface Section {
  draftId: string;
  sourceId: string;
  type: "UI" | "FILTER" | "MAPPING";
  index: number;
  name: string;
  columns: number;
  rows: number;
  tabs: Tab[];
}
export interface WidgetConfiguration {
  sections: Section[];
}

export const widgetConfigurationsSlice = createSlice({
  name: "widgetConfigurations",
  initialState: initialState.widgetConfigurations,
  reducers: {
    getWidgetCofigurations: (
      state,
      action: PayloadAction<WidgetConfiguration>,
    ): WidgetConfiguration => {
      const { payload } = action;
      return (state = payload);
    },
  },
});

export const { getWidgetCofigurations } = widgetConfigurationsSlice.actions;
