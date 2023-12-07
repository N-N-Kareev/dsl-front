export interface SetupButtonProps {
  children: JSX.Element | string;
  styles?: any;
  disabled?: boolean;
  action: () => void;
}
