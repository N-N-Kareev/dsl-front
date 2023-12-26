import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { User, userGet } from '../counter/userSlice';
import { getUserRequest } from '@/src/requests/getUserRequest';

export const getUser =
  (): ThunkAction<void, RooteState, unknown, PayloadAction<User>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getUserRequest();
      if (data !== null) {
        dispatch(userGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
