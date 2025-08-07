import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../../store";
import {
  dashboardActions,
  WidgetGenerator,
} from "../../slices/dashboard.slice";
import {
  WidgetGeneratorMapping,
  WidgetGeneratorSettings,
} from "@/src/requests/Dashboard/WidgetGenerator/interfaces";
import { updateWidgetGeneratorRequest } from "@/src/requests/Dashboard/WidgetGenerator/updateWidgetGeneratorRequest";

export const updateWidgetGeneratorAction =
  (
    id: string,
    type: string,
    name: string,
    mappings: WidgetGeneratorMapping[],
    settings: WidgetGeneratorSettings,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<WidgetGenerator>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateWidgetGeneratorRequest(
        id,
        type,
        name,
        mappings,
        settings,
      );
      if (data !== null) {
        dispatch(dashboardActions.updateWidgetGenerator(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
