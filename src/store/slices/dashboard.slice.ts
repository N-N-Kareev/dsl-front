import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import { IStorageTemp} from "@/src/models/IStorage";
import {IWidgetTemplate} from "@/src/models/IWidgetTemplate";
import {IDashboard, PopupProps} from "@/src/models/IDashboard";
import {IDraftDashboard} from "@/src/models/IDraftDashboard";
import {Component} from "@/src/store/counter/componentSlice";

type WidgetType = 'PIE_CHART' | 'LINE_CHART' | 'BAR_CHART' | 'TABLE' | 'INFO_BLOCK';

type ViewType = 'DASHBOARD' | 'EDIT_WIDGET_DATA';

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
}

type CREATED_DASH = Pick<IDashboard, 'description' | 'name' | 'file' | 'rows' | 'columns' | 'groupId' | 'modalWidth' | 'modalHeight'>

interface DashboardState {
  draggingWidgetTemplate: Omit<IWidgetTemplate, 'icon'> | null;
  dashboard: IDashboard | null;
  popup: PopupProps | null;
  widgets: DashboardWidget[];
  tempWidgets: DashboardWidget[];
  createdDashboard: null | CREATED_DASH;
  tempDashboard: null | IDraftDashboard;
  viewDashboardId: null | string;
  view: ViewType;
  widgetsDeleted: string[],
  draggingStorage: IStorageTemp | null;
  currentStorage: IStorageTemp | null;
  components: Component[]
}

const initialState: DashboardState = {
  draggingWidgetTemplate: null,
  widgets: [],
  tempWidgets: [],
  view: 'DASHBOARD',
  widgetsDeleted: [],
  dashboard: null,
  currentStorage: null,
  popup: null,
  tempDashboard: null,
  draggingStorage: null,
  createdDashboard: null,
  viewDashboardId: null,
  components: []
};

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setDraggingWidgetTemplate(state, action: PayloadAction<Omit<IWidgetTemplate, 'icon'> | null>) {
      state.draggingWidgetTemplate = action.payload;
    },
    addWidget(state, action: PayloadAction<DashboardWidget>) {
      state.widgets.push(action.payload);
    },
    addWidgets(state, action: PayloadAction<DashboardWidget[]>) {
      state.widgets = action.payload;
      state.tempWidgets = action.payload;
    },
    updateWidget(state, action: PayloadAction<any>) {
      const widgetIndex = state.widgets.findIndex((widget) => widget.id === action.payload.id);
      if (widgetIndex === -1) return;
      state.widgets[widgetIndex] = {...state.widgets[widgetIndex], ...action.payload};
    },
    removeWidget(state, action: PayloadAction<string>) {
      state.widgets = [...state.widgets.filter(el => el.id !== action.payload)];
      state.widgetsDeleted.push(action.payload)
    },
    clearWidgets(state) {
      state.widgets = [];
    },
    setView(state, action: PayloadAction<ViewType>) {
      state.view = action.payload;
    },
    setPopup(state, action: PayloadAction<PopupProps | null>) {
      state.popup = action.payload;
    },
    setViewDashboardId(state, action: PayloadAction<string | null>) {
      state.viewDashboardId = action.payload;
    },
    setDraggingStorage(state, action: PayloadAction<IStorageTemp | null>) {
    // setDraggingStorage(state, action: PayloadAction<IStorageTemp | null>) {

      if (action.payload === null) {
        state.currentStorage = state.draggingStorage
      }

      state.draggingStorage = action.payload;
    },
    setComponents(state, action: PayloadAction<Component[]>) {
      state.components = action.payload;
    },
    // setCurrentStorage(state, action: PayloadAction<IStorageTemp | null>) {
    setCurrentStorage(state, action: PayloadAction<IStorageTemp | null>) {

      if (action.payload === null) {
        state.view = 'DASHBOARD'
      }

      state.currentStorage = action.payload;
    },
    setCreatedDashboard(state, action: PayloadAction<any>) {
      state.createdDashboard = action.payload;
    },
    setTempDashboard(state, action: PayloadAction<IDraftDashboard | null>) {
      state.tempDashboard = action.payload;
    },
    setDashboard(state, action: PayloadAction<IDashboard | null>) {
      state.dashboard = action.payload;
    },
  },
});

export const dashboardActions = dashboardSlice.actions;
