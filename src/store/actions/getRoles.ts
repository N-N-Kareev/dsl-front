import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { RolesData, rolesGet } from '../counter/rolesSlice';
import { getRolesRequest } from '@/src/requests/getRolesRequest';
export const getRoles =
  (
    departmentId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<RolesData>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getRolesRequest(departmentId);
      if (data !== null) {
        dispatch(rolesGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
