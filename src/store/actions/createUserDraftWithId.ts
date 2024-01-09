import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { UserDraft, userDraftCreate } from '../counter/userDraftSlice';
import { createUserDraftWithIdRequest } from '@/src/requests/createUserDraftWithIdRequest';

export const createUserDraftWithId =
  (
    setOpen: React.Dispatch<React.SetStateAction<boolean>>
  ): ThunkAction<void, RooteState, unknown, PayloadAction<UserDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createUserDraftWithIdRequest(setOpen);
      if (data !== null) {
        dispatch(userDraftCreate(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
