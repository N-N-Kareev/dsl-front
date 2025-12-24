// import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
// import { RooteState } from '../store';
// import { ScriptAction, scriptStop } from '../counter/scriptsSlice';
// import { postScriptStopRequest } from '@/src/requests/postScriptStopRequest';

// export const stopScript =
//   (
//     scriptId: string
//   ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptAction>> =>
//   async (dispatch): Promise<void | unknown> => {
//     try {
//       const data = await postScriptStopRequest(scriptId);
//       if (data) {
//         dispatch(scriptStop(data));
//       }
//     } catch (e) {
//       return console.log(e);
//     }
//   };
