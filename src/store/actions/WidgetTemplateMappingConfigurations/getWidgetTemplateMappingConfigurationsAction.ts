import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { WidgetConfiguration } from "../../counter/widgetConfigurationsSlice";
import { getWidgetTemplateConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateConfigurations/getWidgetTemplateConfigurationRequest";
import { getWidgetTemplateMappingConfigurations } from "../../counter/widgetTemplateMappingConfigurationsSlice";

export const getWidgetTemplateMappingConfigurationsAction =
  (
    widgetTemplateId: string,
    confType: "MAPPING",
    widgetTemplateMappingId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfiguration>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetTemplateConfigurationRequest(
        widgetTemplateId,
        confType,
        widgetTemplateMappingId,
      );

      console.log("getWidgetTemplateMappingConfigurationsAction", data);

      if (data !== null) {
        dispatch(getWidgetTemplateMappingConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
