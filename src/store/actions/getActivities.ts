import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { ActivitieData, activitiesGet } from '../counter/activitiesSlice';
import { getActivitiesRequest } from '@/src/requests/getActivitiesRequest';

export const getActivities =
  (
    page: number,
    isAdmin: boolean,
    entityType: string,
    action?: string,
    employeeId?: string,
    fromDate?: string,
    toDate?: string,
    setPage?: React.Dispatch<React.SetStateAction<number>>,
    setLoading?: React.Dispatch<React.SetStateAction<boolean>>
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ActivitieData>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
   
      const data = await getActivitiesRequest(
        page,
        isAdmin,
        entityType,
        action==='ALL' ? '' :action,
        employeeId==='ALL' ? '' :employeeId,
        fromDate,
        toDate,
        setPage,
        setLoading
      );
      
      if (data !== null) {
        dispatch(activitiesGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
