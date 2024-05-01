import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {IStorage} from "@/src/models/IStorage";
import {IWidgetTemplate} from "@/src/models/IWidgetTemplate";

type WidgetType = 'PIE_CHART' | 'LINE_CHART' | 'BAR_CHART' | 'TABLE' | 'INFO_BLOCK';

type ViewType = 'DASHBOARD' | 'EDIT_WIDGET_DATA';

export interface DashboardWidget {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  type: WidgetType;
  preferredWidth: number;
  preferredHeight: number;
}

interface DashboardState {
  draggingWidgetTemplate: Omit<IWidgetTemplate, 'icon'> | null;
  widgets: DashboardWidget[];
  view: ViewType;
  draggingStorage: Omit<IStorage, 'groupId' | 'groupName'> | null;
  currentStorage: Omit<IStorage, 'groupId' | 'groupName'> | null;
}

const initialState: DashboardState = {
  draggingWidgetTemplate: null,
  widgets: [],
  view: 'DASHBOARD',
  currentStorage: null,
  draggingStorage: null,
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
    updateWidget(state, action: PayloadAction<Omit<DashboardWidget, 'type' | 'preferredWidth' | 'preferredHeight'>>) {
      const widgetIndex = state.widgets.findIndex((widget) => widget.id === action.payload.id);
      if (widgetIndex === -1) return;
      state.widgets[widgetIndex] = { ...state.widgets[widgetIndex], ...action.payload };
    },
    setView(state, action: PayloadAction<ViewType>) {
      state.view = action.payload;
    },
    setDraggingStorage(state, action: PayloadAction<Omit<IStorage, 'groupId' | 'groupName'> | null>) {
      state.draggingStorage = action.payload;
    },
    setCurrentStorage(state, action: PayloadAction<Omit<IStorage, 'groupId' | 'groupName'> | null>) {
      state.currentStorage = action.payload;
    },
  },
});

export const dashboardActions = dashboardSlice.actions;
