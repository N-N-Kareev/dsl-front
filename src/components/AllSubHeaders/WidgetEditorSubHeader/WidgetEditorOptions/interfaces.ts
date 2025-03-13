import { GroupData } from "@/src/store/counter/groupSlice";

export interface Props {
  name: string;
  openMappingEditor: () => void;
  setName: React.Dispatch<React.SetStateAction<string>>;
  description: string;
  setDescription: React.Dispatch<React.SetStateAction<string>>;
  marginRight: string;
  displaysOption: boolean;
  setDisplaysOption: React.Dispatch<React.SetStateAction<boolean>>;
  groupId: string;
  setGroupId: React.Dispatch<React.SetStateAction<string>>;
  groups: GroupData;
  groupName: string;
  setGroupName: React.Dispatch<React.SetStateAction<string>>;
  openInfoModal: boolean;
  setOpenInfoModal: React.Dispatch<React.SetStateAction<boolean>>;
  isNew: boolean;
  checkName: boolean;
  setCheckName: React.Dispatch<React.SetStateAction<boolean>>;
  handleSave: () => void;
  onDelete: () => void;
  publicOrAutorization: boolean;
  setPublicOrAutorization: React.Dispatch<React.SetStateAction<boolean>>;
}
