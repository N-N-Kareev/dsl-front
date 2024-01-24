import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { StoragesData, storagesGet } from '../counter/storagesSlice';
import { getStoragesRequest } from '@/src/requests/getStoragesRequest';

export const getStorages =
  (
    page: number,
    departmentId: string,
    groupId: string,
    setLoading?: React.Dispatch<React.SetStateAction<boolean>>
  ): ThunkAction<void, RooteState, unknown, PayloadAction<StoragesData>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getStoragesRequest(
        page,
        departmentId,
        groupId,
        setLoading
      );
      if (data !== null) {
        dispatch(storagesGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
