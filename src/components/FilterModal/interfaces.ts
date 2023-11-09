export interface Props {
  'open': boolean;
  'filter': string;
  'setOpen': React.Dispatch<React.SetStateAction<boolean>>;
  'setFilter': React.Dispatch<React.SetStateAction<string>>;
}