import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { dashboardActions, StorageData } from "../slices/dashboard.slice";
import { getStorageData } from "@/src/requests/Mapping/getStorageData";

export const getStorageDataAction =
  (
    storageId: string,
    databaseId: string,
    tableName: string,
    columnName: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<StorageData | null>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getStorageData(
        storageId,
        databaseId,
        tableName,
        columnName,
      );
      if (data !== null) {
        dispatch(dashboardActions.getStorageData(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
