export interface DataTable {
  object: string;
  isImport?: boolean;
  isExport?: boolean;
  add?: boolean;
  write?: boolean;
  read?: boolean;
  isHighlighted?:boolean
  children: DataTable[] | null;
}
