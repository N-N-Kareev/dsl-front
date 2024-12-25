import { INode } from "@/src/components";
import { SideBarRedactor } from "@/src/components/SideBarRedactor/SideBarRedactor";
import {
  addScript,
  removeScripts,
  setList,
} from "@/src/store/counter/scriptListSlice";
import { State } from "@/src/store/initialState";
import { store } from "@/src/store/store";
import { EAssetResourceType } from "@/types/apiTypes";
import { ChangeEvent } from "react";
import { useSelector } from "react-redux";

interface SideBarRedactorScriptProps {
  handleFileInputChange: (event: ChangeEvent<HTMLInputElement>) => void;
  setCurrentId: (value: string) => void;
  currentId: string;
}

export const SideBarRedactorScript = ({
  handleFileInputChange,
  setCurrentId,
  currentId,
}: SideBarRedactorScriptProps) => {
  const scriptDraft = useSelector((state: State) => state.scriptDraft);
  return (
    <SideBarRedactor
      setCurrentId={setCurrentId}
      currentId={currentId}
      handleFileInputChange={() => void 0}
      assetList={useSelector((state: State) => state.scriptList) as INode[]}
      instanceInfo={{
        draftId: scriptDraft.draftId,
        sourceId: scriptDraft.sourceId,
        type: EAssetResourceType.SCRIPT,
      }}
      addItemToList={(item) => store.dispatch(addScript(item))}
      removeItemsFromList={(itemsIds) =>
        store.dispatch(removeScripts(itemsIds))
      }
      setAssetList={(newList) => store.dispatch(setList(newList))}
    />
  );
};
