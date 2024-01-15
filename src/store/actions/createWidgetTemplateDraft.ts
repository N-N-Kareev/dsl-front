import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { createWidgetTemplateDraftRequest } from '@/src/requests/createWidgetTemplateDrawtRequest';
import {
  WidgetTemplateDraft,
  widgetTemplateDraftCreate
} from '../counter/widgetTemplateDraftSlice';

export const createWidgetTemplateDraft =
  (
    departmentId: string,
    widgetTemplateId?: string
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetTemplateDraft>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createWidgetTemplateDraftRequest(
        departmentId,
        widgetTemplateId
      );
      if (data !== null) {
        dispatch(widgetTemplateDraftCreate(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
