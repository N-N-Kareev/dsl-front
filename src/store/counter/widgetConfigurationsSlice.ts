import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { ComponentType } from "@/src/components/WidgetConfigurationComponents/config/componentTypes";

export interface Element {
  id: string;
  type: ComponentType;
  metadata: {};
  value: any;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}
export interface Tab {
  id: string;
  index: number;
  name: string;
  elements: Element[];
}
export interface Section {
  id: string;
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
