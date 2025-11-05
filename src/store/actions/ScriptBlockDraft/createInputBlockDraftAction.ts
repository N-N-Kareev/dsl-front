//ошибка в нейминге сбивает с толку, поэтому закомментировал

// import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
// import { RooteState } from "../../store";
// import {
//   createInputBlockDraft,
//   ScriptBlockDraft,
// } from "../../counter/scriptBlockDraftSlice";
// import { createInputBlockDraftRequest } from "@/src/requests/ScriptBlockDraft/createInputBlockDraftRequest";

// export const createInputBlockDraftAction =
//   (
//     scriptDraftId: string,
//     type: string,
//   ): ThunkAction<void, RooteState, unknown, PayloadAction<ScriptBlockDraft>> =>
//   async (dispatch): Promise<void | unknown> => {
//     try {
//       const data = await createInputBlockDraftRequest(scriptDraftId, type);
//       if (data !== null) {
//         dispatch(createInputBlockDraft(data));
//       }
//     } catch (e) {
//       return console.log(e);
//     }
//   };
