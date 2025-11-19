import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { WidgetConfiguration } from "../../counter/widgetConfigurationsSlice";
import { getWidgetTemplateDraftConfigurations } from "../../counter/widgetTemplateDraftConfigurationSlice";
import { getWidgetTemplateDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateDraftConfigurations/getWidgetTemplateDraftConfigurationRequest";

export const getWidgetTemplateDraftConfigurationsAction =
  (
    widgetTemplateDraftId: string,
    confType: "UI" | "FILTER" | "MAPPING",
    widgetTemplateMappingDraftId?: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfiguration>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetTemplateDraftConfigurationRequest(
        widgetTemplateDraftId,
        confType,
        widgetTemplateMappingDraftId,
      );

      if (data !== null) {
        dispatch(getWidgetTemplateDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
