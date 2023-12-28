export interface Props {
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
  description: string;
  setDescription: React.Dispatch<React.SetStateAction<string>>;
  marginRight: string;
  displaysOption: boolean;
  setDisplaysOption: React.Dispatch<React.SetStateAction<boolean>>;
}
