import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface WidgetTemplateFile {
  id: string;
  name: string;
  contentType: string;
  contentLength: number;
  path: string;
}

export interface WidgetTemplateFileContent {
  content: WidgetTemplateFile[];
}

export const widgetTemplateFilesSlice = createSlice({
  name: 'widgetTemplateFiles',
  initialState: initialState.widgetTemplateFiles,
  reducers: {
    widgetTemplateFilesGet: (
      state,
      action: PayloadAction<WidgetTemplateFileContent>
    ): WidgetTemplateFileContent => {
      const { payload } = action;
      return (state = payload);
    }
  }
});

export const { widgetTemplateFilesGet } = widgetTemplateFilesSlice.actions;
