import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { IWidgetMappings } from "@/src/models/IWidgetTemplate";
import { updateWidgetDraftMapping } from "@/src/requests/Mapping/updateWidgetDraftMapping";
import { dashboardActions } from "../slices/dashboard.slice";

export const updateWidgetDraftMappingAction =
  (
    storageId: string | undefined,
    tableName: string | undefined,
    columnName: string | undefined,
    widgetDraftId: string | undefined,
    widgetMappingDraftId: string | undefined,
    filterConjunctionType: boolean,
    filterLastOnly: boolean | undefined,
    filterByUserId: boolean | undefined,
    filters: any,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<IWidgetMappings | null>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const obj = await updateWidgetDraftMapping(
        storageId,
        tableName,
        columnName,
        widgetDraftId,
        widgetMappingDraftId,
        filterConjunctionType,
        filterLastOnly,
        filterByUserId,
        filters,
      );

      if (obj !== null) {
        dispatch(dashboardActions.updateWidgetDraftMapping(obj));
      }
    } catch (e) {
      return console.log(e);
    }
  };
