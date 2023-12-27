export interface Props {
  totalElements: number;
  filteredData: any[] | [];
  handleChange: (event: React.ChangeEvent<unknown>, value: number) => void;
}
