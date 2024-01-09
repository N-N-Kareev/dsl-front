import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { UserDraft, userDraftGet } from '../counter/userDraftSlice';
import { getUserDraftByIdRequest } from '@/src/requests/getUserDraftByIdRequest';

export const getUserDraft =
  (
    userDraftId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<UserDraft>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getUserDraftByIdRequest(userDraftId);
      console.log('data with avatar::', data);

      if (data !== null) {
        dispatch(userDraftGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
