import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { WidgetConfiguration } from "../../counter/widgetConfigurationsSlice";
import { updateConfigurationValueWidgetDraftConfigurations } from "../../counter/widgetDraftConfigurationsSlice";
import { updateConfigurationValueWidgetDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetDraftConfigurations/updateConfigurationValueWidgetDraftConfigurationRequest";

export const updateConfigurationValueWidgetDraftConfigurationsAction =
  (
    widgetDraftId: string,
    elementId: string,
    value: string,
    widgetMappingDraftId?: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfiguration>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data =
        await updateConfigurationValueWidgetDraftConfigurationRequest(
          widgetDraftId,
          elementId,
          value,
          widgetMappingDraftId,
        );

      if (data !== null) {
        dispatch(updateConfigurationValueWidgetDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
