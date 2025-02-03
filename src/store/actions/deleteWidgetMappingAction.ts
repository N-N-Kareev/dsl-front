import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { dashboardActions } from "../slices/dashboard.slice";
import { deleteMappingWidgetDraft } from "@/src/requests/Mapping/deleteMappingWidgetDraft";

export const deleteWidgetDraftMappingAction =
  (
    widgetDraftId: string | undefined,
    widgetMappingDraftId: string | undefined,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<string | null>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await deleteMappingWidgetDraft(
        widgetDraftId,
        widgetMappingDraftId,
      );
      if (data) {
        dispatch(dashboardActions.deleteWidgetDraftMapping(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
