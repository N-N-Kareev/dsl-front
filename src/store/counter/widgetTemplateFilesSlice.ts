import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialState } from "../initialState";

export interface WidgetTemplateFile {
  id: string;
  name: string;
  contentType: string;
  contentLength: number;
  path: string;
}

export const widgetTemplateFilesSlice = createSlice({
  name: "widgetTemplateFiles",
  initialState: initialState.widgetTemplateFiles,
  reducers: {
    widgetTemplateFilesGet: (
      _,
      { payload }: PayloadAction<WidgetTemplateFile[]>,
    ) => {
      return payload;
    },
    addWidgetTemplateFiles: (
      state,
      action: PayloadAction<WidgetTemplateFile[] | WidgetTemplateFile>,
    ) => {
      const { payload } = action;
      if (Array.isArray(payload)) {
        state = [...state, ...payload];
        return state;
      }
      return [...state, payload];
    },
    updateWidgetTemplateFiles: (
      state,
      action: PayloadAction<WidgetTemplateFile>,
    ) => {
      const { payload } = action;

      return [...state.filter((file) => file.id !== payload.id), payload];
    },
    setWidgetTemplateFiles(
      _,
      { payload }: PayloadAction<WidgetTemplateFile[]>,
    ) {
      return payload;
    },
    removeWidgetTemplateFiles(state, { payload }: PayloadAction<string[]>) {
      return state.filter((file) => !payload.find((id) => id === file.id));
    },
  },
});

export const {
  widgetTemplateFilesGet,
  addWidgetTemplateFiles,
  updateWidgetTemplateFiles,
  setWidgetTemplateFiles,
  removeWidgetTemplateFiles,
} = widgetTemplateFilesSlice.actions;
