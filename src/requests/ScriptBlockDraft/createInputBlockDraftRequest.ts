//ошибка в нейминге сбивает с толку  - закомментировал

// import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
// import { SnackType } from "@/src/store/counter/snackBarSlice";
// import { store } from "@/src/store/store";

// export const createInputBlockDraftRequest = async (
//   scriptDraftId: string,
//   type: string,
// ) => {
//   const API_URL = process.env.NEXT_PUBLIC_API_URL;
//   const accessToken = sessionStorage.getItem("accessToken");

//   if (!accessToken) {
//     return null;
//   } else {
//     const headers = {
//       Authorization: `Bearer ${accessToken}`,
//       "Content-Type": "application/json",
//     };

//     try {
//       const response: Response = await fetch(`${API_URL}/script_block_drafts`, {
//         method: "POST",
//         headers,
//         body: JSON.stringify({
//           scriptDraftId,
//           type,
//         }),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         return data;
//       } else {
//         store.dispatch(openSnackBarAction(SnackType.error, data.message, true));
//       }
//     } catch (e) {
//       return console.log(e);
//     }
//   }
// };
