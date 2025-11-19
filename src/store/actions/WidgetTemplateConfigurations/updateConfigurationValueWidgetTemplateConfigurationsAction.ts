import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { WidgetConfiguration } from "../../counter/widgetConfigurationsSlice";
import { updateConfigurationValueWidgetTemplateConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateConfigurations/updateConfigurationValueWidgetTemplateConfigurationRequest";
import { updateConfigurationValueWidgetTemplateConfigurations } from "../../counter/widgetTemplateConfigurationsSlice";

export const updateConfigurationValueWidgetTemplateConfigurationsAction =
  (
    widgetTemplateId: string,
    elementId: string,
    value: string,
    widgetTemplateMappingId?: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfiguration>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data =
        await updateConfigurationValueWidgetTemplateConfigurationRequest(
          widgetTemplateId,
          elementId,
          value,
          widgetTemplateMappingId,
        );

      if (data !== null) {
        dispatch(updateConfigurationValueWidgetTemplateConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
