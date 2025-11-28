import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { deleteSectionWidgetTemplateDraftConfigurations } from "../../counter/widgetTemplateDraftConfigurationSlice";
import { deleteSectionWidgetTemplateDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateDraftConfigurations/deleteSectionWidgetTemplateDraftConfigurationRequest";
import { WidgetConfigurationDraft } from "../../counter/widgetDraftConfigurationsSlice";

export const deleteSectionWidgetTemplateDraftConfigurationsAction =
  (
    widgetTemplateDraftId: string,
    sectionId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfigurationDraft>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await deleteSectionWidgetTemplateDraftConfigurationRequest(
        widgetTemplateDraftId,
        sectionId,
      );

      if (data !== null) {
        dispatch(deleteSectionWidgetTemplateDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
