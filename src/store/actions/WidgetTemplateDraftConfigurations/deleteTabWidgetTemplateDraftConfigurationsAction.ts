import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { deleteTabWidgetTemplateDraftConfigurations } from "../../counter/widgetTemplateDraftConfigurationSlice";
import { deleteTabWidgetTemplateDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateDraftConfigurations/deleteTabWidgetTemplateDraftConfigurationRequest";
import { WidgetConfigurationDraft } from "../../counter/widgetDraftConfigurationsSlice";

export const deleteTabWidgetTemplateDraftConfigurationsAction =
  (
    widgetTemplateDraftId: string,
    tabId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfigurationDraft>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await deleteTabWidgetTemplateDraftConfigurationRequest(
        widgetTemplateDraftId,
        tabId,
      );

      if (data !== null) {
        dispatch(deleteTabWidgetTemplateDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
