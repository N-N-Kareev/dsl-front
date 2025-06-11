export interface IDashboard {
  id: string;
  name: string;
  description?: string;
  columns: number;
  rows: number;
  modalWidth: number;
  modalHeight: number;
  groupId?: string;
  file?: any;
  lastModifiedTimestamp: string;
  logoUrl: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  widgetCount: number;
  lastModifiedByName: string;
  sessionId: string;
  createdByName: string;
  publicAccess: boolean;
}

export interface PopupProps {
  height: string;
  placement: string;
  targetWidgetId: string;
  width: string;
  x: string;
  y: string;
}
