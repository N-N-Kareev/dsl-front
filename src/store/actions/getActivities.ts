import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { ActivitieData, activitiesGet } from '../counter/activitiesSlice';
import { getActivitiesRequest } from '@/src/requests/getActivitiesRequest';

export const getActivities =
  (
    page: number,
    isAdmin: boolean,
    entityType: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ActivitieData>> =>
  async (dispath): Promise<void | unknown> => {
    try {
      const data = await getActivitiesRequest(page, isAdmin, entityType);
      if (data !== null) {
        dispath(activitiesGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
