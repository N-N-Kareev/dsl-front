import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { User, specificUserUpdate } from '../counter/usersSlice';
import { patchUserRoleRequest } from '@/src/requests/patchUserRoleRequest';
import { useAppSelector } from '@/src/hooks/typedAsyncThunk';

export const patchUserRole =
  ({
    userId,
    roleId,
    roleName,
    setEditMode,
    additionalFields
  }: {
    userId: string;
    roleId: string;
    roleName: string;
    setEditMode: React.Dispatch<React.SetStateAction<boolean>>;
    additionalFields: { firstName: string; lastName: string };
  }): ThunkAction<void, RooteState, unknown, PayloadAction<User>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await patchUserRoleRequest({
        userId: userId,
        roleId: roleId,
        setEditMode: setEditMode
      });
      if (data !== null) {
        console.log('userId:', userId);
        console.log('roleId:', roleId);
        const specificUserPayload: User = {
          id: userId,
          firstName: additionalFields.firstName,
          lastName: additionalFields.lastName,
          roleId: roleId,
          roleName: roleName
        };

        dispatch(specificUserUpdate(specificUserPayload));
        console.log('gotcha!');
      }
    } catch (e) {
      return console.log(e);
    }
  };
