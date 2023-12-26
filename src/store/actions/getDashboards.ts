import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { Dashboard, dashboardsGet } from '../counter/dashboardsSlice';
import { getDashboardsRequest } from '@/src/requests/getDashboardsRequest';

export const getDashboards =
  (): ThunkAction<void, RooteState, unknown, PayloadAction<Dashboard[]>> =>
  async (dispath): Promise<void | unknown> => {
    try {
      const data = await getDashboardsRequest();
      if (data !== null) {
        dispath(dashboardsGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
