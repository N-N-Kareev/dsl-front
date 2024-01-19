import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import {
  ActivityMetadata,
  getActivityMetatdataReducer
} from '../counter/activityMetadataSlice';
import { getActivityMetadataRequest } from '@/src/requests/getActivityMetadataRequest';

export const getActivityMetadataAction =
  (
    isAdmin: boolean
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ActivityMetadata>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getActivityMetadataRequest(isAdmin);
      if (data !== null) {
        dispatch(getActivityMetatdataReducer(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
