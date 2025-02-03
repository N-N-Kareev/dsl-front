import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import {
  WidgetTemplateDraftMappings,
  widgetTemplateDraftMappingsActions,
} from "../counter/widgetTemplateDraftMappingsSlice";
import { updateWidgetTemplateDraftMapping } from "@/src/requests/Mapping/updateWidgetTemplateDraftMapping";

export const updateWidgetTemplateDraftMappingsAction =
  (
    widgetTemplateDraftId: string,
    widgetTemplateMappingDraftId: string,
    types: string[],
    multiple: boolean,
    twoWayBinding: boolean,
    required: boolean,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetTemplateDraftMappings>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateWidgetTemplateDraftMapping(
        widgetTemplateDraftId,
        widgetTemplateMappingDraftId,
        types,
        multiple,
        twoWayBinding,
        required,
      );

      console.log(updateWidgetTemplateDraftMappingsAction, data);

      if (data !== null) {
        dispatch(
          widgetTemplateDraftMappingsActions.updateWidgetTemplateDraftMappings(
            data,
          ),
        );
      }
    } catch (e) {
      return console.log(e);
    }
  };
