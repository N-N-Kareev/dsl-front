import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { WidgetConfiguration } from "../../counter/widgetConfigurationsSlice";
import { getWidgetDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetDraftConfigurations/getWidgetDraftConfigurationRequest";
import { getWidgetDraftConfigurations } from "../../counter/widgetDraftConfigurationsSlice";

export const getWidgetDraftConfigurationsAction =
  (
    widgetDraftId: string,
    confType: "UI" | "FILTER" | "MAPPING",
    widgetMappingDraftId?: string,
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
        dispatch(getWidgetDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
