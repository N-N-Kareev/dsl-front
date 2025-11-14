import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { WidgetConfiguration } from "../../counter/widgetConfigurationsSlice";
import { deleteElementWidgetTemplateDraftConfigurations } from "../../counter/widgetTemplateDraftConfigurationSlice";
import { deleteElementWidgetTemplateDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateDraftConfigurations/deleteElementWidgetTemplateDraftConfigurationRequest";

export const deleteElementWidgetTemplateDraftConfigurationsAction =
  (
    widgetTemplateDraftId: string,
    elementId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfiguration>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await deleteElementWidgetTemplateDraftConfigurationRequest(
        widgetTemplateDraftId,
        elementId,
      );

      if (data !== null) {
        dispatch(deleteElementWidgetTemplateDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
