import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  getWidgetCofigurations,
  WidgetConfiguration,
} from "../../counter/widgetConfigurationsSlice";
import { getWidgetCofigurationsRequest } from "@/src/requests/WidgetConfigurations/WidgetConfigurations/getWidgetCofigurationsRequest";

export const getWidgetCofigurationsAction =
  (
    widgetId: string,
    confType: "UI" | "FILTER" | "MAPPING",
    widgetMappingId?: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfiguration>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetCofigurationsRequest(
        widgetId,
        confType,
        widgetMappingId,
      );

      if (data !== null) {
        dispatch(getWidgetCofigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
