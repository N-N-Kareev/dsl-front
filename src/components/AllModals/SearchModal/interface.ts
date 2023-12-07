import { Filter } from '../../Header/interfaces';

export interface Props {
  search: boolean;
  setSearch: React.Dispatch<React.SetStateAction<boolean>>;
  filter: Filter[] | null;
  searchValue: string;
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}
