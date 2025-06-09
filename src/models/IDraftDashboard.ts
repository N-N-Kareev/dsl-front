export interface IDraftDashboard {
  draftId: string;
  sourceId: string;
  name: string;
  groupId?: string;
  description?: string;
  columns: number;
  modalHeight: number;
  modalWidth: number;
  rows: number;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  publicAccess: boolean;
}
