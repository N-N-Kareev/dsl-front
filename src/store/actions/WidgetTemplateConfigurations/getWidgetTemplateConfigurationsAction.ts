import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { WidgetConfiguration } from "../../counter/widgetConfigurationsSlice";
import { getWidgetTemplateConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateConfigurations/getWidgetTemplateConfigurationRequest";
import { getWidgetTemplateConfigurations } from "../../counter/widgetTemplateConfigurationsSlice";

export const getWidgetTemplateConfigurationsAction =
  (
    widgetTemplateId: string,
    confType: "UI" | "FILTER" | "MAPPING",
    widgetTemplateMappingId?: string,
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

      console.log("getWidgetTemplateConfigurationsAction", data);

      if (data !== null) {
        dispatch(getWidgetTemplateConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
