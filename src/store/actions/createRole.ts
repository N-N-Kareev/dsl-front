import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { createRoleRequest } from '@/src/requests/createRoleRequest';
import { Role, addRole } from '../counter/rolesSlice';

export const createRole =
  (
    name: string,
    departmentId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Role>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createRoleRequest(name, departmentId);
      if (data !== null) {
        dispatch(addRole({ id: data.id, name: data.name }));
      }
    } catch (e) {
      return console.log(e);
    }
  };
