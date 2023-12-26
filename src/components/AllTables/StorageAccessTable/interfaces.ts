export interface DataTable {
  object: string;
  isImport?:boolean,
  isExport?:boolean,
  add?:boolean,
  white?:boolean,
  read?:boolean,
  children: DataTable[] | null
}
