import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { updateElementOnTabWidgetTemplateDraftConfigurations } from "../../counter/widgetTemplateDraftConfigurationSlice";
import { updateElementOnTabWidgetTemplateDraftConfigurationsRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateDraftConfigurations/updateElementOnTabWidgetTemplateDraftConfigurationsRequest";
import { WidgetConfigurationDraft } from "../../counter/widgetDraftConfigurationsSlice";

export const updateElementOnTabWidgetTemplateDraftConfigurationsAction =
  (
    widgetTemplateDraftId: string,
    elementId: string,
    metadata: {},
    name: string,
    x: number,
    y: number,
    width: number,
    height: number,
    value: {},
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfigurationDraft>
  > =>
  async (dispatch): Promise<void | unknown> => {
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
        dispatch(updateElementOnTabWidgetTemplateDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
