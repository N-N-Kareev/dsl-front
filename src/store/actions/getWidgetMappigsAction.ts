import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { IWidgetMappings } from "@/src/models/IWidgetTemplate";
import { getWidgetMapping } from "@/src/requests/Components/getWidgetMapping";
import { dashboardActions } from "../slices/dashboard.slice";

export const getWidgetMappigsAction =
  (
    widgetId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<IWidgetMappings | null>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetMapping(widgetId);
      if (data !== null) {
        dispatch(dashboardActions.getWidgetMappings(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
