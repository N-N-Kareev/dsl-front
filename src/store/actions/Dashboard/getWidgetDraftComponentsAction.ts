import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  dashboardActions,
  WidgetDraftComponents,
} from "../../slices/dashboard.slice";
import { getWidgetDraftComponents } from "@/src/requests/Dashboard/getWidgetDraftComponents";

export const getWidgetDraftComponentsAction =
  (
    widgetDraftId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetDraftComponents>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetDraftComponents(widgetDraftId);
      if (data !== null) {
        dispatch(dashboardActions.getWidgetDraftComponents(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
