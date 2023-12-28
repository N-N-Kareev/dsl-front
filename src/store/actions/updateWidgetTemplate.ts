import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import {
  WidgetTemplateOne,
  widgetTemplateUpdate
} from '../counter/widgetTemlateOneSlice';
import { updateWidgetTemplateRequest } from '@/src/requests/updateWidgetTemplateRequest';

export const updateWidgetTemplate =
  (
    widgetTemplateId: string | null,
    name: string,
    description: string,
    svg: string,
    html: string,
    js: string,
    cssContent: string,
    cssClass: string,
    data: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<WidgetTemplateOne>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const obj = await updateWidgetTemplateRequest(
        widgetTemplateId,
        name,
        description,
        svg,
        html,
        js,
        cssContent,
        cssClass,
        data
      );

      if (obj !== null) {
        dispatch(widgetTemplateUpdate(obj));
      }
    } catch (e) {
      return console.log(e);
    }
  };
