import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { UsersData, usersGet } from '../counter/usersSlice';
import { getUsersRequest } from '@/src/requests/getUsersRequest';

export const getUsers =
  (
    departmentId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<UsersData>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getUsersRequest(departmentId);
      if (data !== null) {
        dispatch(usersGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
