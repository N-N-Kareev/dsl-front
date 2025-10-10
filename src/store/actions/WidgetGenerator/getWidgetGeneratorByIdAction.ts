import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  dashboardActions,
  WidgetGenerator,
} from "../../slices/dashboard.slice";
import { getWidgetGeneratorByIdRequest } from "@/src/requests/Dashboard/WidgetGenerator/getWidgetGeneratorByIdRequest";

export const getWidgetGeneratorByIdAction =
  (
    id: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<WidgetGenerator>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetGeneratorByIdRequest(id);
      if (data !== null) {
        dispatch(dashboardActions.getWidgetGeneratorById(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
