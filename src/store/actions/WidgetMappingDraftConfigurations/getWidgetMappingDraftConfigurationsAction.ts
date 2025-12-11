import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { WidgetConfiguration } from "../../counter/widgetConfigurationsSlice";
import { getWidgetDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetDraftConfigurations/getWidgetDraftConfigurationRequest";
import { getWidgetMappingDraftConfigurations } from "../../counter/widgetMappingDraftConfigurationsSlice";

export const getWidgetMappingDraftConfigurationsAction =
  (
    widgetDraftId: string,
    confType: "MAPPING",
    widgetMappingDraftId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfiguration>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetDraftConfigurationRequest(
        widgetDraftId,
        confType,
        widgetMappingDraftId,
      );

      if (data !== null) {
        dispatch(getWidgetMappingDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
