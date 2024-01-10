export interface ModalProps {
  openModal: boolean;
  handleCloseModal: () => void;
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
  description: string;
  setDescription: React.Dispatch<React.SetStateAction<string>>;
  isScript: boolean;
}
