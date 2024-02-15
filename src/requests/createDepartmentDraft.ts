import { openSnackBarAction } from '../store/actions/openSnackBar';
import { SnackType } from '../store/counter/snackBarSlice';
import { store } from '../store/store';

export const createDepartmentDraft = async (
  setOpenDepartmentModal: React.Dispatch<React.SetStateAction<boolean>>,
  setDepartmentDraftId: React.Dispatch<React.SetStateAction<string | null>>,
  sourceId?: string
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem('accessToken');

  if (!accessToken) {
    //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    };

    try {
      const response: Response = await fetch(`${API_URL}/department_drafts`, {
        method: 'POST',
        headers,
        body: JSON.stringify(sourceId ? { sourceId } : {})
      });

      const data = await response.json();

      if (response.ok) {
        setDepartmentDraftId(data.draftId);
        setOpenDepartmentModal(true);
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            'Department draft created successfully',
            true
          )
        );
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(SnackType.error, 'Oops, something went wrong!', true)
      );
      return console.log(e);
    }
  }
};
