import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { UpdatedRole } from '@/src/components/AllSubHeaders/AccessSettingsSubHeader/interfaces';
import { Role, updateRoleReducer } from '../counter/roleSlice';
import { updateRoleRequest } from '@/src/requests/updateRoleRequest';

export const updateRoleAction =
  (
    roleId: string,
    updatedRole: UpdatedRole
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Role>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateRoleRequest(roleId, updatedRole);
      if (data !== null) {
        dispatch(updateRoleReducer(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
