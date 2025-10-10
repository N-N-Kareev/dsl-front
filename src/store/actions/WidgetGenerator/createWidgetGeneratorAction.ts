import { createAsyncThunk } from "@reduxjs/toolkit";
import { createWidgetGeneratorRequest } from "@/src/requests/Dashboard/WidgetGenerator/createWidgetGeneratorRequest";
import {
  WidgetGeneratorMapping,
  WidgetGeneratorSettings,
} from "@/src/requests/Dashboard/WidgetGenerator/interfaces";
import { WidgetGenerator } from "../../slices/dashboard.slice";

export const createWidgetGeneratorAction = createAsyncThunk<
  WidgetGenerator, // return type
  {
    dashboardId: string;
    type: string;
    name: string;
    mappings: WidgetGeneratorMapping[];
    settings: WidgetGeneratorSettings;
  }
>(
  "widgetGenerator/create",
  async ({ dashboardId, type, name, mappings, settings }) => {
    const data = await createWidgetGeneratorRequest(
      dashboardId,
      type,
      name,
      mappings,
      settings,
    );

    if (!data) {
      throw new Error("Failed to create widget generator");
    }

    return data;
  },
);
