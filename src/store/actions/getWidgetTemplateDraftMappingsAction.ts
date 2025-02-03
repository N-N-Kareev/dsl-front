import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { getWidgetTemplateDraftMappings } from "@/src/requests/Mapping/getWidgetTemplateDraftMappings";
import {
  WidgetTemplateDraftMappings,
  widgetTemplateDraftMappingsActions,
} from "../counter/widgetTemplateDraftMappingsSlice";

export const getWidgetTemplateDraftMappingsAction =
  (
    widgetTemplateDraftId: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetTemplateDraftMappings | null>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetTemplateDraftMappings(widgetTemplateDraftId);
      if (data !== null) {
        dispatch(
          widgetTemplateDraftMappingsActions.getWidgetTemplateDraftMappings(
            data,
          ),
        );
      }
    } catch (e) {
      return console.log(e);
    }
  };
