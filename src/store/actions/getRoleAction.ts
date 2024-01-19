import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { Role, getRoleReducer } from '../counter/roleSlice';
import { getRoleRequest } from '@/src/requests/getRoleRequest';
export const getRoleAction =
  (
    roleId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Role>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getRoleRequest(roleId);
      if (data !== null) {
        dispatch(getRoleReducer(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
