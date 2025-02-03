import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import {
  dashboardActions,
  DashboardDraftParameters,
} from "../slices/dashboard.slice";
import { deleteDashboardDraftParameters } from "@/src/requests/Mapping/deleteDashboardDraftParameters";

export const deleteDashboardDraftParametersAction =
  (
    parameterDraftId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<DashboardDraftParameters | null>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await deleteDashboardDraftParameters(parameterDraftId);

      if (data) {
        dispatch(dashboardActions.deleteDashboardDraftParameters(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
