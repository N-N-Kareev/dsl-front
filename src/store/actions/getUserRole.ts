import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { Role } from '../counter/rolesSlice';
import { checkRole } from '@/src/requests/checkRole';
import { getUserRoleReducer } from '../counter/userRoleSlice';

export const getUserRole =
  (
    roleId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Role>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await checkRole(roleId);
      if (data) {
        dispatch(getUserRoleReducer(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
