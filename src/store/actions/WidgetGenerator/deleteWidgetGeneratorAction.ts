import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import { dashboardActions } from "../../slices/dashboard.slice";
import { deleteWidgetGeneratorRequest } from "@/src/requests/Dashboard/WidgetGenerator/deleteWidgetGeneratorRequest";

export const deleteWidgetGeneratorAction =
  (
    id: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<boolean>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await deleteWidgetGeneratorRequest(id);
      if (data) {
        dispatch(dashboardActions.deleteWidgetGenerator(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
