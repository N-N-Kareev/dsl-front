import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";

import { updateParameterDashboardDraftRequest } from "@/src/requests/Mapping/updateParameterDashboardDraftRequest";
import {
  dashboardActions,
  DashboardDraftParameters,
} from "../../slices/dashboard.slice";
import { RooteState } from "../../store";

export const updateParameterDashboardDraftAction =
  (
    parameterDraftId: string,
    name: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<DashboardDraftParameters>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateParameterDashboardDraftRequest(
        parameterDraftId,
        name,
      );

      if (data !== null) {
        dispatch(dashboardActions.updateDashboardDraftParameters(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
