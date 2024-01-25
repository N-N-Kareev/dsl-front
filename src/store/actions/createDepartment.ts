import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { Department, departmentCreate } from '../counter/departmentsSlice';
import { createDepartmentRequest } from '@/src/requests/createDepartmentRequest';

export const createDepartment =
  (
    name: string,
    departmnetDraftId: string | null
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Department>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createDepartmentRequest(name, departmnetDraftId);

      if (data !== null) {
        dispatch(departmentCreate(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
