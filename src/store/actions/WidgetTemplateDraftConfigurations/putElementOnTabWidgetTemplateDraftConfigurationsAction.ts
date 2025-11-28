import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { putElementOnTabWidgetTemplateDraftConfigurations } from "../../counter/widgetTemplateDraftConfigurationSlice";
import { putElementOnTabWidgetTemplateDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateDraftConfigurations/putElementOnTabWidgetTemplateDraftConfigurationRequest";
import { WidgetConfigurationDraft } from "../../counter/widgetDraftConfigurationsSlice";

export const putElementOnTabWidgetTemplateDraftConfigurationsAction =
  (
    widgetTemplateDraftId: string,
    tabId: string,
    type: string,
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
      const data = await putElementOnTabWidgetTemplateDraftConfigurationRequest(
        widgetTemplateDraftId,
        tabId,
        type,
        metadata,
        name,
        x,
        y,
        width,
        height,
        value,
      );

      if (data !== null) {
        dispatch(putElementOnTabWidgetTemplateDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
