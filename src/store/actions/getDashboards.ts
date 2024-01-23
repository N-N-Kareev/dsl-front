import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { DashboardsData, dashboardsGet } from '../counter/dashboardsSlice';
import { getDashboardsRequest } from '@/src/requests/getDashboardsRequest';

export const getDashboards =
  (
    page: number,
    departmentId: string,
    groupId?: string,
    size?: number
  ): ThunkAction<void, RooteState, unknown, PayloadAction<DashboardsData>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getDashboardsRequest(
        page,
        departmentId,
        groupId,
        size
      );
      if (data !== null) {
        dispatch(dashboardsGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
