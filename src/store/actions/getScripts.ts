import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { ScriptsData, scriptsGet } from '../counter/scriptsSlice';
import { getScriptsRequest } from '@/src/requests/getScriptsRequest';

export const getScripts =
  (
    page: number,
    departmentId: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptsData>> =>
  async (dispath): Promise<void | unknown> => {
    try {
      const data = await getScriptsRequest(page, departmentId);
      if (data !== null) {
        dispath(scriptsGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
