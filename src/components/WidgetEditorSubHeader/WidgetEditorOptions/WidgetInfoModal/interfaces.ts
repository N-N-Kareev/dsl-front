import { GroupData } from "@/src/store/counter/groupSlice";

export interface ModalProps {
  openModal: boolean;
  handleCloseModal: () => void;
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
  description: string;
  setDescription: React.Dispatch<React.SetStateAction<string>>;
  isScript: boolean;
  groupId: string;
  setGroupId: React.Dispatch<React.SetStateAction<string>>;
  groups: GroupData;
  groupName: string;
  setGroupName: React.Dispatch<React.SetStateAction<string>>;
  groupType: string;
  isNew: boolean;
  checkName: boolean;
  setCheckName: React.Dispatch<React.SetStateAction<boolean>>;
  handleSave: () => void;
  publicOrAutorization: boolean;
  setPublicOrAutorization: React.Dispatch<React.SetStateAction<boolean>>;
}
