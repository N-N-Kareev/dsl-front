import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { updateTabWidgetTemplateDraftConfigurations } from "../../counter/widgetTemplateDraftConfigurationSlice";
import { updateTabWidgetTemplateDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateDraftConfigurations/updateTabWidgetTemplateDraftConfigurationRequest";
import { WidgetConfigurationDraft } from "../../counter/widgetDraftConfigurationsSlice";

export const updateTabWidgetTemplateDraftConfigurationsAction =
  (
    widgetTemplateDraftId: string,
    tabId: string,
    name: string,
    index: number,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfigurationDraft>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateTabWidgetTemplateDraftConfigurationRequest(
        widgetTemplateDraftId,
        tabId,
        name,
        index,
      );

      if (data !== null) {
        dispatch(updateTabWidgetTemplateDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
