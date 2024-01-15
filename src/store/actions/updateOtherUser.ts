// import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
// import { RooteState } from '../store';
// import { userGet } from '../counter/userSlice';
// import { updateUserRequest } from '@/src/requests/updateUserRequest';
// import { updateOtherUserRequest } from '@/src/requests/updateOtherUserRequest';
// import {
//   SpecificUserPayload,
//   User,
//   specificUserUpdate
// } from '../counter/usersSlice';

// export const updateOtherUser =
//   ({
//     userId,
//     userDraftId,
//     firstName,
//     lastName,
//     roleId,
//     roleName,
//     setEditMode
//   }: {
//     userId: string;
//     userDraftId: string;
//     firstName: string;
//     lastName: string;
//     roleId: string;
//     roleName: string;
//     setEditMode: React.Dispatch<React.SetStateAction<boolean>>;
//   }): ThunkAction<void, RooteState, unknown, PayloadAction<User>> =>
//   async (dispatch): Promise<void | unknown> => {
//     try {
//       const data = await updateOtherUserRequest({
//         userDraftId: userDraftId,
//         firstName: firstName,
//         lastName: lastName,
//         roleId: roleId,
//         setEditMode: setEditMode
//       });
//       if (data !== null) {
//         const specificUserPayload: User = {
//           id: userId,
//           firstName: firstName,
//           lastName: lastName,
//           roleId: roleId,
//           roleName: roleName
//         };

//         dispatch(specificUserUpdate(specificUserPayload));
//       }
//     } catch (e) {
//       return console.log(e);
//     }
//   };
