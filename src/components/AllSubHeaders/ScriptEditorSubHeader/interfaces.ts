import { ScriptDraft } from "@/src/store/counter/scriptDraft";
import { ScriptList } from "@/src/store/counter/scriptListSlice";

export interface ScriptEditorSubHeaderProps {
  content: string;
  pageName: string;
  fetchData?: (sourceId: string) => void;
  currentDraft?: string;
  scriptName?: string;
  editMode?: boolean;
  groupDraftId?: string;
  openInfoModal: boolean;
  setOpenInfoModal: React.Dispatch<React.SetStateAction<boolean>>;
  isNew: boolean;
  scriptInfo: ScriptList | undefined;
  scriptDraft: ScriptDraft;
  onBack?: (() => void) | null;
}
