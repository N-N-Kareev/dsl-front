import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import {
  WidgetTemplateFileContent,
  widgetTemplateFilesGet
} from '../counter/widgetTemplateFilesSlice';
import { getWidgetTemplateFilesRequest } from '@/src/requests/getWidgetTemplateFilesRequest';

export const getWidgetTemlateFiles =
  (
    widgetTemplateId: string
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetTemplateFileContent>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetTemplateFilesRequest(widgetTemplateId);
      if (data !== null) {
        dispatch(widgetTemplateFilesGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
