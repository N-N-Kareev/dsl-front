import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { WidgetConfiguration } from "../../counter/widgetConfigurationsSlice";
import { updateConfigurationValueWidgetDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetDraftConfigurations/updateConfigurationValueWidgetDraftConfigurationRequest";
import { updateConfigurationValueWidgetMappingDraftConfigurations } from "../../counter/widgetMappingDraftConfigurationsSlice";

export const updateConfigurationValueWidgetMappingDraftConfigurationsAction =
  (
    widgetDraftId: string,
    elementId: string,
    value: any,
    widgetMappingDraftId: string,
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
        dispatch(
          updateConfigurationValueWidgetMappingDraftConfigurations(data),
        );
      }
    } catch (e) {
      return console.log(e);
    }
  };
