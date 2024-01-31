import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { getScriptFiles } from '@/src/requests/getScriptFiles';
import { ScriptList, scriptListGet } from '../counter/scriptListSlice';
import { getCurrentVerion } from '@/src/requests/getCurrentVersion';
import { TabScriptItem } from '@/app/script_editor/interfaces';

export const getScriptListCurrentVersion =
  (
    id: string,
    setOpenScript:React.Dispatch<React.SetStateAction<TabScriptItem[]>>,
    setCurrentId:React.Dispatch<React.SetStateAction<string>>,
    version?: string
  ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptList[]>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getCurrentVerion(id, version);
      if (data !== null) {
        dispatch(scriptListGet(data.content));

        const defaultScript = data.content.find((item: ScriptList) => item.name === 'run.py') 
        setOpenScript([defaultScript]);
        setCurrentId(defaultScript.id);
      }
    } catch (e) {
      return console.log(e);
    }
  };
