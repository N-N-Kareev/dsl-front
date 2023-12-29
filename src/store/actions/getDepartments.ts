import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { Department, departmentsGet } from '../counter/departmentsSlice';
import { getDepartmentRequest } from '@/src/requests/getDepartmentsRequest';

export const getDepartments =
  (): ThunkAction<void, RooteState, unknown, PayloadAction<Department[]>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getDepartmentRequest();
      if (data !== null) {
        dispatch(departmentsGet(data.content));
      }
    } catch (e) {
      return console.log(e);
    }
  };
