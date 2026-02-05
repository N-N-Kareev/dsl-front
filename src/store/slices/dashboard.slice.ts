import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ICurrentStorageDb, IStorageTemp } from "@/src/models/IStorage";
import { IWidgetMappings, IWidgetTemplate } from "@/src/models/IWidgetTemplate";
import { IDashboard, PopupProps } from "@/src/models/IDashboard";
import { IDraftDashboard } from "@/src/models/IDraftDashboard";
import { Component } from "@/src/store/counter/componentSlice";
import {
  WidgetGeneratorMapping,
  WidgetGeneratorSettings,
} from "@/src/requests/Dashboard/WidgetGenerator/interfaces";

export type WidgetType =
  | "PIE_CHART"
  | "LINE_CHART"
  | "BAR_CHART"
  | "TABLE"
  | "INFO_BLOCK";

type ViewType = "DASHBOARD" | "EDIT_WIDGET_DATA";

export interface DashboardWidget {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  widgetTemplateId: string;
  type: WidgetType;
  preferredWidth: number;
  name: string;
  preferredHeight: number;
  sourceId?: string;
  widgetId?: string;
  htmlRootUrl?: string;
  fileVersion?: string;
}

type CREATED_DASH = Pick<
  IDashboard,
  | "description"
  | "name"
  | "file"
  | "rows"
  | "columns"
  | "groupId"
  | "modalWidth"
  | "modalHeight"
>;

export interface WidgetTemplateMappings {
  draftId: string;
  sourceId: string;
  name: string;
  types: string[];
  multiple: boolean;
  twoWayBinding: boolean;
  required: boolean;
}

export interface StorageData {
  content: string[];
  totalElements: number;
}

export interface DashboardDraftParameters {
  content: {
    name: string;
    draftId: string;
    sourceId: string;
  }[];
}

export interface DashboardParameters {
  content: {
    name: string;
    id: string;
  }[];
}

export interface WidgetDraftComponent {
  componentId: string;
  name: string;
  description: string;
  targetId: string;
  action: string;
  parameters: {
    dashboardParameterId: string;
    columnName: string;
  }[];
}
export interface WidgetDraftComponents {
  content: WidgetDraftComponent[];
}

export interface WidgetGenerators {
  content: {
    id: string;
    name: string;
    type: string;
  }[];
  totalElements: number;
}

export interface WidgetGenerator {
  id: string;
  type: string;
  name: string;
  mappings: WidgetGeneratorMapping[];
  settings: WidgetGeneratorSettings;
  widgetTemplateId: string;
}

interface DashboardState {
  draggingWidgetTemplate: Omit<IWidgetTemplate, "icon"> | null;
  dashboard: IDashboard | null;
  popup: PopupProps | null;
  widgets: DashboardWidget[];
  tempWidgets: DashboardWidget[];
  createdDashboard: null | CREATED_DASH;
  tempDashboard: null | IDraftDashboard;
  viewDashboardId: null | string;
  view: ViewType;
  widgetsDeleted: string[];
  draggingStorage: IStorageTemp | null;
  currentStorage: IStorageTemp | null;
  components: Component[];
  currentStorageDb: ICurrentStorageDb | null;
  widgetMappings: IWidgetMappings | null;
  widgetTemplateMappings: WidgetTemplateMappings[] | null;
  storageData: StorageData | null;
  dashboardDraftParameters: DashboardDraftParameters | null;
  coordsMenu: { x: number; y: number } | null;
  activeEl: DashboardWidget | null;
  dragOverWidgetId: string | null;
  targetWidget: DashboardWidget | null;
  contextMenuCoords: { x: number; y: number } | null;
  menuTargetEl: any | null;
  dashboardParameters: DashboardParameters | null;
  widgetDraftComponents: WidgetDraftComponents | null;
  publicAccess: boolean | undefined;
  widgetGenerators: WidgetGenerators | null;
  widgetGenerator: WidgetGenerator | null;
}

const initialState: DashboardState = {
  draggingWidgetTemplate: null,
  widgets: [],
  tempWidgets: [],
  view: "DASHBOARD",
  widgetsDeleted: [],
  dashboard: null,
  currentStorage: null,
  popup: null,
  tempDashboard: null,
  draggingStorage: null,
  createdDashboard: null,
  viewDashboardId: null,
  components: [],
  currentStorageDb: null,
  widgetMappings: null,
  widgetTemplateMappings: null,
  storageData: null,
  dashboardDraftParameters: null,
  dashboardParameters: null,
  coordsMenu: null,
  activeEl: null,
  dragOverWidgetId: null,
  targetWidget: null,
  contextMenuCoords: null,
  menuTargetEl: null,
  widgetDraftComponents: null,
  publicAccess: undefined,
  widgetGenerators: null,
  widgetGenerator: null,
};

export const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    setCoordsMenu(state, action) {
      state.coordsMenu = action.payload;
    },
    setActiveEl(state, action) {
      state.activeEl = action.payload;
    },
    setDragOverWidgetId(state, action) {
      state.dragOverWidgetId = action.payload;
    },
    linkStorageToWidget(state, action) {
      const { widgetId, storageId } = action.payload;
      console.log(`Linked storage ${storageId} to widget ${widgetId}`);
    },
    setDraggingWidgetTemplate(
      state,
      action: PayloadAction<Omit<IWidgetTemplate, "icon"> | null>,
    ) {
      state.draggingWidgetTemplate = action.payload;
    },
    applyWidgetDragWithCollision: (
      state,
      action: PayloadAction<DashboardWidget[]>,
    ) => {
      state.widgets = action.payload;
    },
    addWidget(state, action: PayloadAction<DashboardWidget>) {
      state.widgets = [...state.widgets, action.payload];
    },
    addWidgets(state, action: PayloadAction<DashboardWidget[]>) {
      state.widgets = action.payload;
      state.tempWidgets = action.payload;
    },
    updateWidget(state, action: PayloadAction<any>) {
      const widgetIndex = state.widgets.findIndex(
        (widget) => widget.id === action.payload.id,
      );
      if (widgetIndex === -1) return;
      state.widgets[widgetIndex] = {
        ...state.widgets[widgetIndex],
        ...action.payload,
      };
    },
    removeWidget(state, action: PayloadAction<string>) {
      state.widgets = [
        ...state.widgets.filter((el) => el.id !== action.payload),
      ];
      state.widgetsDeleted.push(action.payload);
    },
    clearWidgets(state) {
      state.widgets = [];
    },
    setPopup(state, action: PayloadAction<PopupProps | null>) {
      state.popup = action.payload;
    },
    setViewDashboardId(state, action: PayloadAction<string | null>) {
      state.viewDashboardId = action.payload;
    },
    setComponents(state, action: PayloadAction<Component[]>) {
      state.components = action.payload;
    },
    setCurrentStorage(state, action: PayloadAction<IStorageTemp | null>) {
      if (action.payload === null) {
        state.view = "DASHBOARD";
      }

      state.currentStorage = action.payload;
    },
    setCreatedDashboard(state, action: PayloadAction<any>) {
      state.createdDashboard = action.payload;
    },
    setTempDashboard(state, action: PayloadAction<IDraftDashboard | null>) {
      state.tempDashboard = action.payload;
    },
    clearTempDashboard(state) {
      state.tempDashboard = null;
      state.createdDashboard = null;
    },
    setDashboard(state, action: PayloadAction<IDashboard | null>) {
      state.dashboard = action.payload;
    },
    getCurrentStorageDb(
      state,
      action: PayloadAction<ICurrentStorageDb | null>,
    ) {
      state.currentStorageDb = action.payload;
    },
    getWidgetMappings(state, action: PayloadAction<IWidgetMappings | null>) {
      state.widgetMappings = action.payload;
    },
    createWidgetMapping(state, action: PayloadAction<IWidgetMappings | null>) {
      state.widgetMappings = action.payload;
    },
    getWidgetTemplateMappings(
      state,
      action: PayloadAction<WidgetTemplateMappings[] | null>,
    ) {
      state.widgetTemplateMappings = action.payload;
    },
    updateWidgetDraftMapping(
      state,
      action: PayloadAction<IWidgetMappings | null>,
    ) {
      state.widgetMappings = action.payload;
    },
    deleteWidgetDraftMapping(state, action: PayloadAction<string | null>) {
      if (state.widgetMappings?.mappings) {
        state.widgetMappings.mappings = state.widgetMappings.mappings.filter(
          (mapping) => mapping.draftId !== action.payload,
        );
      }
    },
    getStorageData(state, action: PayloadAction<StorageData | null>) {
      state.storageData = action.payload;
    },
    getDashboardDraftParameters(
      state,
      action: PayloadAction<DashboardDraftParameters | null>,
    ) {
      state.dashboardDraftParameters = action.payload;
    },
    getDashboardParameters(
      state,
      action: PayloadAction<DashboardParameters | null>,
    ) {
      state.dashboardParameters = action.payload;
    },
    createDashboardDraftParameters(
      state,
      action: PayloadAction<DashboardDraftParameters | null>,
    ) {
      state.dashboardDraftParameters = action.payload;
    },
    deleteDashboardDraftParameters(
      state,
      action: PayloadAction<DashboardDraftParameters | null>,
    ) {
      state.dashboardDraftParameters = action.payload;
    },
    updateDashboardDraftParameters(
      state,
      action: PayloadAction<DashboardDraftParameters>,
    ) {
      state.dashboardDraftParameters = action.payload;
    },
    setContextMenuCoords: (
      state,
      action: PayloadAction<{ x: number; y: number } | null>,
    ) => {
      state.contextMenuCoords = action.payload;
    },
    setMenuTargetEl: (state, action: PayloadAction<any | null>) => {
      state.menuTargetEl = action.payload;
    },
    setDraggingStorage: (state, action: PayloadAction<IStorageTemp | null>) => {
      console.log("Redux - Setting draggingStorage:", action.payload);
      state.draggingStorage = action.payload;
    },
    setView: (state, action: PayloadAction<ViewType>) => {
      console.log("Redux - Setting view:", action.payload);
      state.view = action.payload;
    },
    setTargetWidget: (state, action: PayloadAction<any>) => {
      console.log("Redux - Setting targetWidget:", action.payload);
      state.targetWidget = action.payload;
    },
    resetDraggingState: (state) => {
      console.log("Redux - Resetting draggingStorage");
      state.draggingStorage = null;
    },
    resetState: (state) => {
      console.log("Redux - Resetting state");
      return initialState;
    },
    getWidgetDraftComponents: (
      state,
      action: PayloadAction<WidgetDraftComponents>,
    ) => {
      state.widgetDraftComponents = action.payload;
    },
    setPublicAccess: (state, action: PayloadAction<boolean | undefined>) => {
      state.publicAccess = action.payload;
    },
    getWidgetGenerators: (state, action: PayloadAction<WidgetGenerators>) => {
      state.widgetGenerators = action.payload;
    },
    getWidgetGeneratorById: (state, action: PayloadAction<WidgetGenerator>) => {
      state.widgetGenerator = action.payload;
    },
    createWidgetGenerator: (state, action: PayloadAction<WidgetGenerator>) => {
      state.widgetGenerator = action.payload;
    },
    updateWidgetGenerator: (state, action: PayloadAction<WidgetGenerator>) => {
      state.widgetGenerator = action.payload;
    },
    deleteWidgetGenerator: (state, action: PayloadAction<boolean>) => {
      if (action.payload) {
        state.widgetGenerator = null;
      }
    },
    clearWidgetGenerator: (state) => {
      state.widgetGenerator = null;
    },
  },
});

export const dashboardActions = dashboardSlice.actions;
