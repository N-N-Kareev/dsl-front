import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { getWidgetTemplateDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateDraftConfigurations/getWidgetTemplateDraftConfigurationRequest";
import { getWidgetTemplateDraftMappingConfigurations } from "../../counter/widgetTemplateDraftMappingConfigurationsSlice";
import { WidgetConfigurationDraft } from "../../counter/widgetDraftConfigurationsSlice";

export const getWidgetTemplateDraftMappingConfigurationsAction =
  (
    widgetTemplateDraftId: string,
    confType: "MAPPING",
    widgetTemplateDraftMappingId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfigurationDraft>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetTemplateDraftConfigurationRequest(
        widgetTemplateDraftId,
        confType,
        widgetTemplateDraftMappingId,
      );

      if (data !== null) {
        dispatch(getWidgetTemplateDraftMappingConfigurations(data));
        return data;
      }
    } catch (e) {
      return console.log(e);
    }
  };
