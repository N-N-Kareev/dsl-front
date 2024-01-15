import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { updateWidgetTemplateDraftRequest } from '@/src/requests/updateWidgetTemplateDraftRquest';
import {
  WidgetTemplateDraft,
  widgetTemplateDraftUpdate
} from '../counter/widgetTemplateDraftSlice';

export const updateWidgetTemplateDraft =
  (
    widgetTemplateId: string,
    name: string,
    description: string
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetTemplateDraft>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateWidgetTemplateDraftRequest(
        widgetTemplateId,
        name,
        description
      );

      if (data !== null) {
        dispatch(widgetTemplateDraftUpdate(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
