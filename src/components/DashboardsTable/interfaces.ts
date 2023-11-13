import { Data } from '@/app/dashboards/interfaces';

export interface Props {
  dataPage: Data[] | null;
  handleDescriptionOpen: (index: number) => void;
  openedDescriptionIndex: number | null;
  handleDescriptionClose: () => void;
  handleGridOpen: (index: number) => void;
  openedGridIndex: number | null;
  handleGridClose: () => void;
}
