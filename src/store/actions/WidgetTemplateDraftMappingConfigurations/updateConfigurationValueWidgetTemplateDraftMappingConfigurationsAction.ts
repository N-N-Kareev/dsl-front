import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { updateElementOnTabWidgetTemplateDraftConfigurationsRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateDraftConfigurations/updateElementOnTabWidgetTemplateDraftConfigurationsRequest";
import { updateConfigurationValueWidgetTemplateDraftMappingConfigurations } from "../../counter/widgetTemplateDraftMappingConfigurationsSlice";
import { WidgetConfigurationDraft } from "../../counter/widgetDraftConfigurationsSlice";

export const updateConfigurationValueWidgetTemplateDraftMappingConfigurationsAction =

    (
      widgetTemplateDraftId: string,
      elementId: string,
      metadata: any,
      name: string,
      x: number,
      y: number,
      width: number,
      height: number,
      value: any,
    ): ThunkAction<
      void,
      RooteState,
      unknown,
      PayloadAction<WidgetConfigurationDraft>
    > =>
    async (dispatch): Promise<void | unknown> => {
      console.log("widgetTemplateDraftId", widgetTemplateDraftId);
      console.log("elementId", elementId);

      try {
        const data =
          await updateElementOnTabWidgetTemplateDraftConfigurationsRequest(
            widgetTemplateDraftId,
            elementId,
            metadata,
            name,
            x,
            y,
            width,
            height,
            value,
          );

        if (data !== null) {
          dispatch(
            updateConfigurationValueWidgetTemplateDraftMappingConfigurations(
              data,
            ),
          );
        }
      } catch (e) {
        return console.log(e);
      }
    };
