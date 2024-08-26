export interface DataTable {
  object: string;
  isRead?: boolean;
  isWrite?: boolean;
  isCreate?: boolean;
  isFull?: boolean;
  isHighlighted?: boolean;
  children: DataTable[] | null;
}
