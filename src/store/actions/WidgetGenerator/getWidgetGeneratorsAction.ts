import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  dashboardActions,
  WidgetGenerators,
} from "../../slices/dashboard.slice";
import { getWidgetGeneratorsRequest } from "@/src/requests/Dashboard/WidgetGenerator/getWidgetGeneratorsRequest";

export const getWidgetGeneratorsAction =
  (
    dashboardId: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<WidgetGenerators>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetGeneratorsRequest(dashboardId);
      if (data !== null) {
        dispatch(dashboardActions.getWidgetGenerators(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
