import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { User, userGet } from '../counter/userSlice';
import { updateUserRequest } from '@/src/requests/updateUserRequest';

export const updateUser =
  ({
    userDraftId,
    firstName,
    lastName,
    email,
    phone
  }: {
    userDraftId: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  }): ThunkAction<void, RooteState, unknown, PayloadAction<User>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateUserRequest(
        userDraftId,
        firstName,
        lastName,
        email,
        phone
      );
      if (data !== null) {
        dispatch(userGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
