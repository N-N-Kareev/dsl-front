import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface Dashboard {
  id: string;
  name: string;
  description: string;
  columns: number;
  rows: number;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  widgetCount: number;
  lastModifiedByName: string;
  createdByName: string;
  fileVersion: string;
  logoUrl: string;
  groupId: string;
  groupName: string;
}

export interface DashboardsData {
  totalElements: number;
  content: Dashboard[];
}

export const dashboardsSlice = createSlice({
  name: 'dashboards',
  initialState: initialState.dashboards,
  reducers: {
    dashboardsGet: (state, action: PayloadAction<DashboardsData>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
  }
});

export const { dashboardsGet } = dashboardsSlice.actions;
