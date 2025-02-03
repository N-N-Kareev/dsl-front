import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import {
  dashboardActions,
  DashboardDraftParameters,
} from "../slices/dashboard.slice";
import { getDashboardDraftParameters } from "@/src/requests/Mapping/getDashboardDraftParameters";

export const getDashboardDraftParametersAction =
  (
    dashboardDraftId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<DashboardDraftParameters | null>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getDashboardDraftParameters(dashboardDraftId);
      dispatch(dashboardActions.getDashboardDraftParameters(data));
    } catch (e) {
      return console.log(e);
    }
  };
