import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  ActivitieData,
  getActivitiesForDashboard,
} from "../../counter/activitiesSlice";
import { getActivitiesForDashboardRequest } from "@/src/requests/Dashboard/getActivitiesForDashboardRequest";

export const getActivitiesForDashboardAction =
  (
    page: number,
    departmentId: string,
    dashboardId: string,
    action?: string,
    fromDate?: string,
    toDate?: string,
    setPage?: React.Dispatch<React.SetStateAction<number>>,
    setLoading?: React.Dispatch<React.SetStateAction<boolean>>,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ActivitieData>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getActivitiesForDashboardRequest(
        page,
        departmentId,
        dashboardId,
        action,
        fromDate,
        toDate,
        setPage,
        setLoading,
      );

      if (data !== null) {
        dispatch(getActivitiesForDashboard(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
