import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";

export interface WidgetTemplate {
  id: string;
  name: string;
  description: string;
  groupId: string;
  fileVersion: string;
  htmlRootUrl: string;
  publicAccess: boolean;
  createdById: string;
  createdTimestamp: string;
  lastModifiedById: string;
  lastModifiedTimestamp: string;
  mappings: WidgetMapping[];
}

export interface WidgetMapping {
  id: string;
  name: string;
  multiple: boolean;
  required: boolean;
  twoWayBinding: boolean;
  types: MappingType[];
}

export type MappingType = "TEXT";

export const widgetTemlateOneSlice = createSlice({
  name: "widgetTemlateOne",
  initialState: initialState.widgetTemlateOne,
  reducers: {
    widgetTemlateOneGet: (state, action: PayloadAction<WidgetTemplate>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    widgetTemplateUpdate: (state, action: PayloadAction<WidgetTemplate>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
  },
});

export const { widgetTemlateOneGet, widgetTemplateUpdate } =
  widgetTemlateOneSlice.actions;
