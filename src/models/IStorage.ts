export interface IStorage {
  id: string;
  type: string;
  name: string;
  databaseId: string;
  lastModifiedTimestamp: string;
  lastModifiedById: string;
  createdTimestamp: string;
  createdById: string;
  lastModifiedByName: string;
  createdByName: string;
  groupId?: string;
  groupName?: string;
}
