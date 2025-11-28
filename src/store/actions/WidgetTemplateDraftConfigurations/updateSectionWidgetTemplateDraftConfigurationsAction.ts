import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { updateSectionWidgetTemplateDraftConfigurations } from "../../counter/widgetTemplateDraftConfigurationSlice";
import { updateSectionWidgetTemplateDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateDraftConfigurations/updateSectionWidgetTemplateDraftConfigurationRequest";
import { WidgetConfigurationDraft } from "../../counter/widgetDraftConfigurationsSlice";

export const updateSectionWidgetTemplateDraftConfigurationsAction =
  (
    widgetTemplateDraftId: string,
    sectionId: string,
    index: number,
    name: string,
    columns: number,
    rows: number,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfigurationDraft>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateSectionWidgetTemplateDraftConfigurationRequest(
        widgetTemplateDraftId,
        sectionId,
        index,
        name,
        columns,
        rows,
      );

      if (data !== null) {
        dispatch(updateSectionWidgetTemplateDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
