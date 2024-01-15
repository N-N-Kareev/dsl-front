// export const updateOtherUserRequest = async ({
//   userDraftId,
//   firstName,
//   lastName,
//   roleId,
//   setEditMode
// }: {
//   userDraftId: string;
//   firstName: string;
//   lastName: string;
//   roleId: string;
//   setEditMode: React.Dispatch<React.SetStateAction<boolean>>;
// }) => {
//   const API_URL = process.env.NEXT_PUBLIC_API_URL;
//   const accessToken = sessionStorage.getItem('accessToken');

//   if (!accessToken) {
//     window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
//     return null;
//   } else {
//     const headers = {
//       Authorization: `Bearer ${accessToken}`,
//       'Content-Type': 'application/json'
//     };

//     try {
//       const response: Response = await fetch(
//         `${API_URL}/user_drafts/${userDraftId}?publish=true`,
//         {
//           method: 'PUT',
//           headers,
//           body: JSON.stringify({ firstName, lastName, roleId })
//         }
//       );

//       const data = await response.json();

//       if (response.status === 200) {
//         setEditMode(false);
//         return data;
//       } else {
//         alert(data.message);
//       }
//     } catch (e) {
//       return console.log(e);
//     }
//   }
// };
