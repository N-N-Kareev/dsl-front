import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { IWidgetMappings } from "@/src/models/IWidgetTemplate";
import { dashboardActions } from "../slices/dashboard.slice";
import { createMappingWidgetDraft } from "@/src/requests/Mapping/createMappingWidgetDraft";

export const createWidgetMappingActions =
  (
    widgetTemplateMappingId: string,
    index: number,
    storageId: string,
    tableName: string,
    columnName: string,
    widgetDraftId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<IWidgetMappings | null>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createMappingWidgetDraft(
        widgetTemplateMappingId,
        index,
        storageId,
        tableName,
        columnName,
        widgetDraftId,
      );
      if (data !== null) {
        dispatch(dashboardActions.getWidgetMappings(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
