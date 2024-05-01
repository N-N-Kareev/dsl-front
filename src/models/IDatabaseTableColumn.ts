type DatabaseTableColumnType = 'TEXT' | 'INTEGER';

export interface IDatabaseTableColumn {
  name: string;
  type: DatabaseTableColumnType;
  nullable: boolean;
  index?: number;
}
