import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

interface IAddAssetFileProps {
  resourceType: "WIDGET_TEMPLATE_CONF_ELEMENT" | "WIDGET_CONF";
  assetCategory: "LOGOS" | "FILES";
  file: File;
  resourceId: string;
  draftId?: string;
}

export const uploadFilesConfigurationsRequest = async ({
  resourceType,
  assetCategory,
  file,
  resourceId,
  draftId,
}: IAddAssetFileProps) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    //window.open(process.env.NEXT_PUBLIC_REDIRECT_URL);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };
    const formData = new FormData();

    formData.append("file", file);
    try {
      const response: Response = await fetch(
        `${API_URL}/assets/${resourceType}/${resourceId}/drafts/${draftId}/${assetCategory}/swagger_upload?replace=true`,
        {
          method: "POST",
          headers,
          body: formData,
        },
      );

      const data = await response.json();
      if (response.ok) {
        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            `File for ${resourceType} successfully uploaded`,
            true,
          ),
        );
        return data;
      } else {
        store.dispatch(openSnackBarAction(SnackType.error, data.message, true));
      }
    } catch (e) {
      return console.log(e);
    }
  }
};
