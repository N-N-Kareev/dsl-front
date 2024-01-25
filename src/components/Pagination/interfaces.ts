export interface Props {
  totalElements: number;
  disableArrow?: boolean;
  handleChange: (event: React.ChangeEvent<unknown>, value: number) => void;
  page?: number
}
