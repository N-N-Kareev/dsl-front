import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { getScriptFiles } from "@/src/requests/getScriptFiles";
import { ScriptList, scriptListGet } from "../counter/scriptListSlice";
import { TabScriptItem } from "@/app/create_script/interfaces";

export const getScriptList =
  (
    sourceId: string,
    setOpenScript: React.Dispatch<React.SetStateAction<TabScriptItem[]>>,
    setCurrentId: React.Dispatch<React.SetStateAction<string>>,
    openScripts: TabScriptItem[],
    draftId?: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptList[]>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getScriptFiles(sourceId, draftId);
      if (data !== null) {
        dispatch(scriptListGet(data.content));
        openScripts.length;
        if (openScripts.length === 0) {
          const defaultScript = data.content.find(
            (item: ScriptList) => item.name === "run.py",
          );
          setOpenScript([
            {
              id: defaultScript.id,
              name: defaultScript.name,
              path: defaultScript.path + defaultScript.name,
            },
          ]);
          setCurrentId(defaultScript.id);
        }
      }
    } catch (e) {
      return console.log(e);
    }
  };
