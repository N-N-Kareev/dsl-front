import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface WidgetTemplateOne {
  id: string;
  name: string;
  description: string;
  svg: string;
  html: string;
  js: string;
  css: string;
  cssClass: string;
  data: string;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
}

export const widgetTemlateOneSlice = createSlice({
  name: 'widgetTemlateOne',
  initialState: initialState.widgetTemlateOne,
  reducers: {
    widgetTemlateOneGet: (state, action: PayloadAction<WidgetTemplateOne>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    widgetTemplateUpdate: (state, action: PayloadAction<WidgetTemplateOne>) => {
      const { payload } = action;
      return (state = { ...payload });
    }
  }
});

export const { widgetTemlateOneGet, widgetTemplateUpdate } =
  widgetTemlateOneSlice.actions;
