import { openSnackBarAction } from "../store/actions/openSnackBar";
import { SnackType } from "../store/counter/snackBarSlice";
import { store } from "../store/store";

export const updateScriptDraft = async (
  name: string,
  content: string,
  draftId: string,
  currentDraft?: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);
  console.log(1)
  if (!accessToken) {
    window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };
    console.log(2)
    console.log({currentDraft, draftId})
    try {
      const response: Response = await fetch(
        `${API_URL}/script_drafts/${currentDraft||draftId}?publish=true`,
        {
          method: 'PUT',
          headers,
          body: JSON.stringify({
            name,
            content
          })
        }
      );
      const data= await response.json()
      console.log({data}, 1)
      if (response.ok) {
        store.dispatch(openSnackBarAction(SnackType.success, 'The script has been updated and published', true))
        return data
      } else {
        store.dispatch(openSnackBarAction(SnackType.error, data.message, true))
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
