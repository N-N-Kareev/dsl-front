import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface WidgetTemplateDraft {
  draftId: string;
  sourceId: string;
  name?: string;
  description: string;
  dataType: string;
  preferredWidth: number;
  preferredHeight: number;
  cssClass: string;
  data: string;
  lastModifiedTimestamp?: string;
  lastModifiedById?: string;
  createdTimestamp?: string;
  createdById?: string;
  htmlRootUrl: string;
  groupId?: string;
}

export const widgetTemplateDraftSlice = createSlice({
  name: 'widgetTemplateDraft',
  initialState: initialState.widgetTemplateDraft,
  reducers: {
    widgetTemplateDraftCreate: (
      state,
      action: PayloadAction<WidgetTemplateDraft>
    ): WidgetTemplateDraft => {
      const { payload } = action;
      return (state = payload);
    },
    widgetTemplateDraftUpdate: (
      state,
      action: PayloadAction<WidgetTemplateDraft>
    ) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    widgetTemplateDraftReset: (
      state,
    ) => {
      return (state = {} as WidgetTemplateDraft);
    }

  }
});

export const { widgetTemplateDraftCreate, widgetTemplateDraftUpdate, widgetTemplateDraftReset } =
  widgetTemplateDraftSlice.actions;
