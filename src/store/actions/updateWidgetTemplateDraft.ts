import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { updateWidgetTemplateDraftRequest } from "@/src/requests/updateWidgetTemplateDraftRquest";
import {
  WidgetTemplateDraft,
  widgetTemplateDraftUpdate,
} from "../counter/widgetTemplateDraftSlice";

export const updateWidgetTemplateDraft =
  (
    widgetTemplateId: string,
    name: string,
    description: string,
    departmentId: string | null,
    groupId: string,
    publicOrAutorization: boolean,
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
        description,
        departmentId,
        groupId,
        publicOrAutorization,
      );

      if (data !== null) {
        dispatch(widgetTemplateDraftUpdate(data));
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  };
