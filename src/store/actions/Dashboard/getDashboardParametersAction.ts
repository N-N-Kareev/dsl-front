import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  dashboardActions,
  DashboardParameters,
} from "../../slices/dashboard.slice";
import { getDashboardParameters } from "@/src/requests/Dashboard/getDashboardParameters";

export const getDashboardParametersAction =
  (
    dashboardId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<DashboardParameters | null>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getDashboardParameters(dashboardId);
      dispatch(dashboardActions.getDashboardParameters(data));
    } catch (e) {
      return console.log(e);
    }
  };
