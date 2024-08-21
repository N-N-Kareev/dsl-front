import { DetailedHTMLProps, HTMLAttributes } from 'react';

export interface NewCheckboxProps
  extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
  activeCheckbox: boolean;
  name: string;
}
