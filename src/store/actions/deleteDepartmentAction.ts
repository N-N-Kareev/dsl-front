import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { deleteDepartmentReducer } from '../counter/departmentsSlice';
import { deleteDepartmentRequest } from '@/src/requests/deleteDepartmentRequest';

export const deleteDepartmentAction =
  (
    departmentId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<string | void>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await deleteDepartmentRequest(departmentId);

      if (data) {
        dispatch(deleteDepartmentReducer(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
