import {IDatabaseTableColumn} from "@/src/models/IDatabaseTableColumn";

export interface IDatabaseTable {
  name: string;
  columns: IDatabaseTableColumn[];
}
