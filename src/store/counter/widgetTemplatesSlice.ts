import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface WidgetTemplate {
  id: string;
  name: string;
  description: string;
  dataType: string;
  preferredWidth: number;
  preferredHeight: number;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  componentCount: number;
  lastModifiedByName: string;
  createdByName: string;
  fileVersion: string;
  logoUrl: string;
  groupId: string;
  groupName: string;
}

export interface WidgetTemplatesData {
  totalElements: number;
  content: WidgetTemplate[];
}

export const widgetTemplatesSlice = createSlice({
  name: 'widgetTemplates',
  initialState: initialState.widgetTemplates,
  reducers: {
    widgetTemplatesGet: (state, action: PayloadAction<WidgetTemplatesData>) => {
      const { payload } = action;
      return (state = { ...payload });
    }
  }
});

export const { widgetTemplatesGet } = widgetTemplatesSlice.actions;
