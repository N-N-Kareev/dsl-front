import { EAssetResourceType } from "@/types/apiTypes";
import { openSnackBarAction } from "../store/actions/openSnackBar";
import { SnackType } from "../store/counter/snackBarSlice";
import { store } from "../store/store";

interface IAddAssetFolderProps {
  resourceType: EAssetResourceType;
  resourceId: string;
  name: string;
  path: string;
  draftId?: string;
}

export const addAssetFolder = async ({
  resourceType,
  resourceId,
  name,
  path,
  draftId,
}: IAddAssetFolderProps) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");
  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/assets/${resourceType}/${resourceId}/drafts/${
          draftId || resourceId
        }/FILES/folder`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({
            name,
            path,
          }),
        },
      );

      if (response.ok) {
        return await response.json();
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(
          SnackType.error,
          "Oops, something went wrong!",
          true,
        ),
      );
      throw e;
    }
  }
};
