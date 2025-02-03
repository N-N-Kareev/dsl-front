import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import {
  dashboardActions,
  DashboardDraftParameters,
} from "../slices/dashboard.slice";
import { updateDashboardDraftParameters } from "@/src/requests/Mapping/updateDashboardDraftParameters";

export const updateDashboardDraftParametersAction =
  (
    dasboardDraftId: string,
    items: {
      name: string;
    }[],
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<DashboardDraftParameters | null>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateDashboardDraftParameters(dasboardDraftId, items);
      if (data !== null) {
        dispatch(dashboardActions.updateDashboardDraftParameters(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
