import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import {
  dashboardActions,
  WidgetTemplateMappings,
} from "../slices/dashboard.slice";
import { getWidgetTemplateMapping } from "@/src/requests/Mapping/getWidgetTemplateMapping";

export const getWidgetTemplateMappingsAction =
  (
    widgetTemplateId: string,
    setWidgetTemplateDraftId: React.Dispatch<React.SetStateAction<string>>,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<WidgetTemplateMappings[] | null>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getWidgetTemplateMapping(
        widgetTemplateId,
        setWidgetTemplateDraftId,
      );
      if (data !== null) {
        dispatch(dashboardActions.getWidgetTemplateMappings(data));
      }

      return data;
    } catch (e) {
      return console.log(e);
    }
  };
