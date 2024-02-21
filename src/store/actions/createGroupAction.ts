import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { Group, createGroupReducer } from '../counter/groupSlice';
import { createGroupRequest } from '@/src/requests/createGroupRequest';

export const createGroupAction =
  (
    name: string,
    groupType: string,
    departmentId: string | null
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Group>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createGroupRequest(name, groupType, departmentId);
      console.log(data)
      if (data) {
        dispatch(createGroupReducer(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
