import {IDatabaseTable} from "@/src/models/IDatabaseTable";

export interface IDatabase {
  id: string;
  tables: IDatabaseTable[];
  primaryKey: [
    {
      name: '_id';
      autoIncrement: boolean;
    },
  ];
}
