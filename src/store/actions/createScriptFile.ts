import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { RooteState } from '../store';
import { ScriptList, addScript } from '../counter/scriptListSlice';
import { addScriptFile } from '@/src/requests/addScriptFile';
import { TabScriptItem } from '@/app/script_editor/interfaces';

export const createScriptFile =
  (
    file: File,
    id: string,
    filePath: string,
    setCurrentId: React.Dispatch<React.SetStateAction<string>>,
    setOpenScript: React.Dispatch<React.SetStateAction<TabScriptItem[]>>,
    currentDraft?: string
  ): ThunkAction<
    void,
    RooteState,
    unknown,
    PayloadAction<ScriptList[] | ScriptList>
  > =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await addScriptFile(file, id, filePath, currentDraft);
      if (data !== null) {
        console.log(data.content);
        dispatch(addScript(data.content));
        setCurrentId(data.content[0].id);
        setOpenScript((prev) => [
          ...prev,
          {
            id: data.content[0].id,
            name: data.content[0].name,
            path: data.content[0].path + data.content[0].name
          }
        ]);
      }
    } catch (e) {
      return console.log(e);
    }
  };
