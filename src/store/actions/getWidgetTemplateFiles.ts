import { getWidgetTemplateFilesRequest } from "@/src/requests/getWidgetTemplateFilesRequest";
import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import {
  WidgetTemplateFile,
  widgetTemplateFilesGet,
} from "../counter/widgetTemplateFilesSlice";
import { RooteState } from "../store";

export const getWidgetTemplateFiles =
  (
    widgetTemplateDraftId: string,
    widgetTemplateId?: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetTemplateFile[]>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetTemplateFilesRequest(
        widgetTemplateDraftId,
        widgetTemplateId,
      );
      if (data && data.content) {
        dispatch(widgetTemplateFilesGet(data.content));

        return data.content;
      }

      return data;
    } catch (e) {
      return console.log(e);
    }
  };
