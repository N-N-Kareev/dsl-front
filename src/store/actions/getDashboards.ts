import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { DashboardsData, dashboardsGet } from '../counter/dashboardsSlice';
import { getDashboardsRequest } from '@/src/requests/getDashboardsRequest';

export const getDashboards =
  (
    page: number
  ): ThunkAction<void, RooteState, unknown, PayloadAction<DashboardsData>> =>
  async (dispath): Promise<void | unknown> => {
    try {
      const data = await getDashboardsRequest(page);
      if (data !== null) {
        dispath(dashboardsGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
