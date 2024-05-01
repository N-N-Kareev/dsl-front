export interface IDashboard {
  id: string;
  name: string;
  description?: string;
  columns: number;
  rows: number;
  groupId?: string;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  widgetCount: number;
  lastModifiedByName: string;
  createdByName: string;
}
