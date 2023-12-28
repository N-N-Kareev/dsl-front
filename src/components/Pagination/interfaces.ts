export interface Props {
  totalElements: number;
  // filteredData?: any[] | [];
  // pagesCount?: number;
  disableArrow?: boolean;
  handleChange: (event: React.ChangeEvent<unknown>, value: number) => void;
}
