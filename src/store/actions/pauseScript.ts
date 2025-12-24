// import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
// import { RooteState } from '../store';
// import { ScriptAction, scriptPause } from '../counter/scriptsSlice';
// import { postScriptPauseRequest } from '@/src/requests/postScriptPauseRequest';

// export const pauseScript =
//   (
//     scriptId: string
//   ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptAction>> =>
//   async (dispatch): Promise<void | unknown> => {
//     try {
//       const data = await postScriptPauseRequest(scriptId);
//       if (data) {
//         dispatch(scriptPause(data));
//       }
//     } catch (e) {
//       return console.log(e);
//     }
//   };
