import { TabScriptItem } from "@/app/create_script/interfaces";
import { addAssetFile } from "@/src/requests/addAssetFile";
import { EAssetResourceType } from "@/types/apiTypes";
import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { addScript, ScriptList } from "../counter/scriptListSlice";
import { RooteState } from "../store";

export const createScriptFile =
  (
    file: File,
    id: string,
    filePath: string,
    setCurrentId: React.Dispatch<React.SetStateAction<string>>,
    setOpenScript: React.Dispatch<React.SetStateAction<TabScriptItem[]>>,
    currentDraft?: string,
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<ScriptList[] | ScriptList>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await addAssetFile({
        resourceType: EAssetResourceType.SCRIPT,
        file: file,
        resourceId: id,
        filePath: filePath,
        draftId: currentDraft,
      });
      if (data !== null) {
        dispatch(addScript(data.content));
        setCurrentId(data.content[0].id);
        setOpenScript((prev) => [
          ...prev,
          {
            id: data.content[0].id,
            name: data.content[0].name,
            path: data.content[0].path + data.content[0].name,
          },
        ]);
      }
    } catch (e) {
      return console.log(e);
    }
  };
