import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import {
  dashboardActions,
  DashboardDraftParameters,
} from "../slices/dashboard.slice";
import { createDashboardDraftParameters } from "@/src/requests/Mapping/createDashboardDraftParameters";

export const createDashboardDraftParametersAction =
  (
    dashboardDraftId: string,
    name: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<DashboardDraftParameters | null>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createDashboardDraftParameters(dashboardDraftId, name);
      if (data !== null) {
        dispatch(dashboardActions.createDashboardDraftParameters(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
