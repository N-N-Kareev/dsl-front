import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { ActivitieData, activitiesGet } from '../counter/activitiesSlice';
import { getActivitiesRequest } from '@/src/requests/getActivitiesRequest';
import { SnackBar, SnackType, openSnackBar } from '../counter/snackBarSlice';

export const openSnackBarAction =
  (
    type: SnackType | undefined,
    text: string | undefined,
    isOpen: boolean
  ): ThunkAction<void, RooteState, unknown, PayloadAction<SnackBar>> =>
  async (dispatch): void => {
    console.log('aaa')
    dispatch(openSnackBar({type, text, isOpen}));
  };
