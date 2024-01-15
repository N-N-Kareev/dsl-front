//CODE DOWN BELLOW IS EXPECTED TO BE DELETED
//but for god sake its still alive for unknown purposes

// export const createUserDraftByIdRequest = async ({
//   setOpen,
//   id
// }: {
//   setOpen: React.Dispatch<React.SetStateAction<boolean>>;
//   id: string;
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
//       // console.log(id);
//       const response: Response = await fetch(`${API_URL}/user_drafts`, {
//         method: 'POST',
//         headers,
//         body: JSON.stringify({
//           sourceId: id
//         })
//       });

//       const data = await response.json();

//       if (response.status === 200) {
//         setOpen(true);
//         return data;
//       } else {
//         alert(data.message);
//       }
//     } catch (e) {
//       return console.log(e);
//     }
//   }
// };
