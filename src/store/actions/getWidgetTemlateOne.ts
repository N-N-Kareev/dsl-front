import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { getWidgetTemplateById } from '@/src/requests/getWidgetTemplateById';
import {
  WidgetTemplateOne,
  widgetTemlateOneGet
} from '../counter/widgetTemlateOneSlice';

export const getWidgetTemlateOne =
  (
    widgetTemplateId: string | null
  ): ThunkAction<void, RooteState, unknown, PayloadAction<WidgetTemplateOne>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetTemplateById(widgetTemplateId);
      if (data !== null) {
        dispatch(widgetTemlateOneGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
