import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { GroupData, getGroupsReducer } from '../counter/groupSlice';
import { getGroupsRequest } from '@/src/requests/getGroupsRequest';
export const getGroupsAction =
  (
    departmentId: string,
    type: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<GroupData>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getGroupsRequest(departmentId, type);
      if (data !== null) {
        dispatch(getGroupsReducer(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
