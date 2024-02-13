import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { postScriptPauseRequest } from '@/src/requests/postScriptPauseRequest';
import { ScriptAction, scriptOnePause } from '../counter/scriptOneSlice';
import { User } from '../counter/userSlice';
import { checkRole } from '@/src/requests/checkRole';
import { Role } from '../counter/rolesSlice';
import { getRoleReducer } from '../counter/roleSlice';

export const getRoleFull =
  (
    roleId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Role>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await checkRole(roleId);
      console.log(data)
      if (data) {
        dispatch(getRoleReducer(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
