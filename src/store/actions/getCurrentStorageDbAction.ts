import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { ICurrentStorageDb } from "@/src/models/IStorage";
import { dashboardActions } from "../slices/dashboard.slice";
import { getCurrentStorageDbRequest } from "@/src/requests/getCurrentStorageDbRequest";

export const getCurrentStorageDbAction =
  (
    storageId: number | string,
    databaseId: string | undefined,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<ICurrentStorageDb | null>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getCurrentStorageDbRequest(storageId, databaseId);
      dispatch(dashboardActions.getCurrentStorageDb(data));
    } catch (e) {
      return console.log(e);
    }
  };
