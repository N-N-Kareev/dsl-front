import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { WidgetConfiguration } from "../../counter/widgetConfigurationsSlice";
import { updateConfigurationValueWidgetTemplateConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateConfigurations/updateConfigurationValueWidgetTemplateConfigurationRequest";
import { updateConfigurationValueWidgetTemplateMappingConfigurations } from "../../counter/widgetTemplateMappingConfigurationsSlice";

export const updateConfigurationValueWidgetTemplateMappingConfigurationsAction =

    (
      widgetTemplateId: string,
      elementId: string,
      value: any,
      widgetTemplateMappingId: string,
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
          dispatch(
            updateConfigurationValueWidgetTemplateMappingConfigurations(data),
          );
        }
      } catch (e) {
        return console.log(e);
      }
    };
