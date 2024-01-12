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
    phone,
    setOpen
  }: {
    userDraftId: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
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
        if (setOpen !== undefined) {
          setOpen(true);
        }
        dispatch(userGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
