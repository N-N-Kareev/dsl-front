import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface Dashboard {
  id: string;
  name: string;
  description: string;
  columns: string;
  rows: string;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  widgetCount: number;
}

export const dashboardsSlice = createSlice({
  name: 'dashboards',
  initialState: initialState.dashboards,
  reducers: {
    dashboardsGet: (state, action: PayloadAction<Dashboard[]>) => {
      const { payload } = action;
      payload.map((dashboard: Dashboard) => {
        if (!state.find((d: Dashboard) => d.id === dashboard.id)) {
          state.push(dashboard);
        }
      });
    }
  }
});

export const { dashboardsGet } = dashboardsSlice.actions;
