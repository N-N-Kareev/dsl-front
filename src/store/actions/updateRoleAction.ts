import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { UpdatedRole } from '@/src/components/AllSubHeaders/AccessSettingsSubHeader/interfaces';
import { Role, updateRoleReducer } from '../counter/roleSlice';
import { updateRoleRequest } from '@/src/requests/updateRoleRequest';
import { getUserRole } from './getUserRole';

export const updateRoleAction =
  (
    roleId: string,
    updatedRole: UpdatedRole,
    userRoleId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Role>> =>
  async (dispatch,ThunkAction): Promise<void | unknown> => {

    try {
      const data = await updateRoleRequest(roleId, updatedRole);

  
      if (data !== null) {
        dispatch(updateRoleReducer(data));
        if (roleId === userRoleId) {
          dispatch(getUserRole(roleId)); 
        }
    
      }
    } catch (e) {
      return console.log(e);
    }
  };
