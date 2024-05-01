import { IDatabaseTableColumn } from '@/models/IDatabaseTableColumn';

export interface IDatabaseTable {
  name: string;
  columns: IDatabaseTableColumn[];
}
