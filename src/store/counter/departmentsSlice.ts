import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface Department {
  id: string;
  name: string;
  fileVersion?: string;
  logoUrl?: string;
}

export const departmentSlice = createSlice({
  name: 'department',
  initialState: initialState.departments,
  reducers: {
    departmentsGet: (state, action: PayloadAction<Department[]>) => {
      const { payload } = action;
      payload.map((department: Department) => {
        if (!state.find((d: Department) => d.id === department.id)) {
          state.push(department);
        }
      });
    },
    departmentCreate: (state, action: PayloadAction<Department>) => {
      state.push(action.payload);
    }
  }
});

export const { departmentsGet, departmentCreate } = departmentSlice.actions;
