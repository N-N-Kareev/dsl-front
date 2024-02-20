import { ReactNode } from 'react';

export interface SetupButtonProps {
  children: ReactNode;
  styles?: any;
  disabled?: boolean;
  action: () => void;
}
