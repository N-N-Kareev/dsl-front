import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { StoragesData, storagesGet } from '../counter/storagesSlice';
import { getStoragesRequest } from '@/src/requests/getStoragesRequest';

export const getStorages =
  (
    page: number,
    departmentId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<StoragesData>> =>
  async (dispath): Promise<void | unknown> => {
    try {
      const data = await getStoragesRequest(page, departmentId);
      if (data !== null) {
        dispath(storagesGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
