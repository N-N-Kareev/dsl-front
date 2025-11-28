import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { WidgetConfiguration } from "./widgetConfigurationsSlice";
import { WidgetConfigurationDraft } from "./widgetDraftConfigurationsSlice";

export const widgetTemplateDraftConfigurationsSlice = createSlice({
  name: "widgetTemplateDraftConfigurations",
  initialState: initialState.widgetTemplateDraftConfigurations,
  reducers: {
    createSectionWidgetTemplateDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfigurationDraft>,
    ): WidgetConfigurationDraft => {
      const { payload } = action;
      return (state = payload);
    },
    createTabWidgetTemplateDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfigurationDraft>,
    ): WidgetConfigurationDraft => {
      const { payload } = action;
      return (state = payload);
    },
    deleteElementWidgetTemplateDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfigurationDraft>,
    ): WidgetConfigurationDraft => {
      const { payload } = action;
      return (state = payload);
    },
    deleteSectionWidgetTemplateDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfigurationDraft>,
    ): WidgetConfigurationDraft => {
      const { payload } = action;
      return (state = payload);
    },
    deleteTabWidgetTemplateDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfigurationDraft>,
    ): WidgetConfigurationDraft => {
      const { payload } = action;
      return (state = payload);
    },
    getWidgetTemplateDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfigurationDraft>,
    ): WidgetConfigurationDraft => {
      const { payload } = action;
      return (state = payload);
    },
    putElementOnTabWidgetTemplateDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfigurationDraft>,
    ): WidgetConfigurationDraft => {
      const { payload } = action;
      return (state = payload);
    },
    updateElementOnTabWidgetTemplateDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfigurationDraft>,
    ): WidgetConfigurationDraft => {
      const { payload } = action;
      return (state = payload);
    },
    updateSectionWidgetTemplateDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfigurationDraft>,
    ): WidgetConfigurationDraft => {
      const { payload } = action;
      return (state = payload);
    },
    updateTabWidgetTemplateDraftConfigurations: (
      state,
      action: PayloadAction<WidgetConfigurationDraft>,
    ): WidgetConfigurationDraft => {
      const { payload } = action;
      return (state = payload);
    },
  },
});

export const {
  createSectionWidgetTemplateDraftConfigurations,
  createTabWidgetTemplateDraftConfigurations,
  deleteElementWidgetTemplateDraftConfigurations,
  deleteSectionWidgetTemplateDraftConfigurations,
  deleteTabWidgetTemplateDraftConfigurations,
  getWidgetTemplateDraftConfigurations,
  putElementOnTabWidgetTemplateDraftConfigurations,
  updateElementOnTabWidgetTemplateDraftConfigurations,
  updateSectionWidgetTemplateDraftConfigurations,
  updateTabWidgetTemplateDraftConfigurations,
} = widgetTemplateDraftConfigurationsSlice.actions;
