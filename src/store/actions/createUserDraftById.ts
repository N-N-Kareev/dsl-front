// CODE DOWN BELLOW IS EXPECTED TO BE DELETED
// but for god sake its still alive for unknown purposes

// import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
// import { RooteState } from '../store';
// import { UserDraft, userDraftCreate } from '../counter/userDraftSlice';
// import { createUserDraftByIdRequest } from '@/src/requests/createUserDraftByIdRequest';

// export const createUserDraftById =
//   ({
//     setOpen,
//     id
//   }: {
//     setOpen: React.Dispatch<React.SetStateAction<boolean>>;
//     id: string;
//   }): ThunkAction<void, RooteState, unknown, PayloadAction<UserDraft>> =>
//   async (dispatch): Promise<void | unknown> => {
//     try {
//       const data = await createUserDraftByIdRequest({
//         setOpen: setOpen,
//         id: id
//       });
//       if (data !== null) {
//         // console.log(data);
//         dispatch(userDraftCreate(data));
//       }
//     } catch (e) {
//       return console.log(e);
//     }
//   };
