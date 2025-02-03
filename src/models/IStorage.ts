import { IconType } from "@/assets/icons";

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
  logoUrl: string;
  createdByName: string;
  groupId?: string;
  groupName?: string;
}

export type BodyValuesSQL = {
  icon: IconType;
  name: string;
  children: { icon: IconType; name: string; type: string; primary?: boolean }[];
};

export type IBODYValues =
  | string[]
  | { icon: IconType; name: string }[]
  | BodyValuesSQL[];

export interface IStorageTemp {
  id: string;
  name: string;
  databaseId?: string;
  type: "DATA" | "SQL" | "CARD";
  bodyValues: IBODYValues;
}

export interface ICurrentStorageDb {
  id: string;
  tables: {
    name: string;
    columns: {
      name: string;
      type: string;
      nullable: boolean;
    }[];
    primaryKey: {
      name: string;
      autoIncrement: boolean;
    }[];
  }[];
}
