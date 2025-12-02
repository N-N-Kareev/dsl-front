import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";

export interface ActivitieChildren {
  id: string;
  entity: string;
  entityId: string;
  action: string;
  result: string;
  companyId: string;
  departmentId: string;
  createdTimestamp: string;
}

export interface Activitie {
  id: string;
  entityName: string;
  entity: string;
  entityId: string;
  action: string;
  authorizationType: string;
  companyId: string;
  departmentId: string;
  createdTimestamp: string;
  createdById: string;
  createdByName: string;
  children: ActivitieChildren[];
}

export interface ActivitieData {
  totalElements: number;
  content: Activitie[];
}

export const activitiesSlice = createSlice({
  name: "actions",
  initialState: initialState.activities,
  reducers: {
    activitiesGet: (state, action: PayloadAction<ActivitieData>) => {
      const { payload } = action;
      return (state = { ...payload });
    },
    getActivitiesForDashboard: (
      state,
      action: PayloadAction<ActivitieData>,
    ) => {
      const { payload } = action;
      return (state = { ...payload });
    },
  },
});

export const { activitiesGet, getActivitiesForDashboard } =
  activitiesSlice.actions;
