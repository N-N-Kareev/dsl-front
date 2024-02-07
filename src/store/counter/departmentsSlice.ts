import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';

export interface Department {
  id: string;
  name: string;
  fileVersion?: string;
  logoUrl?: string;
  deletable: boolean;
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
      console.log(action.payload)
      state.push(action.payload);
    },
    editDepartmentReducer: (state, action: PayloadAction<Department>) => {
      const { payload } = action;
      return state.map((department: Department) => {
        if (department.id === payload.id) {
          return payload;
        }
        return department;
      });
    },
    deleteDepartmentReducer: (state, action: PayloadAction<string>) => {
      const { payload } = action;
      return state.filter(
        (department: Department) => department.id !== payload
      );
    }
  }
});

export const {
  departmentsGet,
  departmentCreate,
  editDepartmentReducer,
  deleteDepartmentReducer
} = departmentSlice.actions;
