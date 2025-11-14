import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { WidgetConfiguration } from "../../counter/widgetConfigurationsSlice";
import { createTabWidgetTemplateDraftConfigurations } from "../../counter/widgetTemplateDraftConfigurationSlice";
import { createTabWidgetTemplateDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateDraftConfigurations/createTabWidgetTemplateDraftConfigurationRequest";

export const createTabWidgetTemplateDraftConfigurationsAction =
  (
    widgetTemplateDraftId: string,
    sectionId: string,
    name: string,
    index: number,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfiguration>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createTabWidgetTemplateDraftConfigurationRequest(
        widgetTemplateDraftId,
        sectionId,
        name,
        index,
      );

      if (data !== null) {
        dispatch(createTabWidgetTemplateDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
