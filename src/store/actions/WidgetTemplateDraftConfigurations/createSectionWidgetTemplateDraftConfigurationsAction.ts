import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { createSectionWidgetTemplateDraftConfigurationRequest } from "@/src/requests/WidgetConfigurations/WidgetTemplateDraftConfigurations/createSectionWidgetTemplateDraftConfigurationRequest";
import { createSectionWidgetTemplateDraftConfigurations } from "../../counter/widgetTemplateDraftConfigurationSlice";
import { WidgetConfigurationDraft } from "../../counter/widgetDraftConfigurationsSlice";

export const createSectionWidgetTemplateDraftConfigurationsAction =
  (
    widgetTemplateDraftId: string,
    type: "UI" | "FILTER" | "MAPPING",
    index: number,
    name: string,
    columns: number,
    rows: number,
    widgetTemplateMappingDraftId?: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetConfigurationDraft>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createSectionWidgetTemplateDraftConfigurationRequest(
        widgetTemplateDraftId,
        type,
        index,
        name,
        columns,
        rows,
        widgetTemplateMappingDraftId,
      );

      if (data !== null) {
        dispatch(createSectionWidgetTemplateDraftConfigurations(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
