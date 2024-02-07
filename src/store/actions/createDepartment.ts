import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { Department, departmentsGet } from '../counter/departmentsSlice';
import { createDepartmentRequest } from '@/src/requests/createDepartmentRequest';
import { getDepartmentRequest } from '@/src/requests/getDepartmentsRequest';

export const createDepartment =
  (
    name: string,
    departmnetDraftId: string | null
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Department[]>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
       await createDepartmentRequest(name, departmnetDraftId);
       const data = await getDepartmentRequest();
      if (data !== null) {
        dispatch(departmentsGet(data.content));
      }
    } catch (e) {
      return console.log(e);
    }
  };
