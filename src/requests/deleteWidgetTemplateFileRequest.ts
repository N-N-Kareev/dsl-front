import { openSnackBarAction } from "../store/actions/openSnackBar";
import { SnackType } from "../store/counter/snackBarSlice";
import { store } from "../store/store";

/**
 * Метод для удаления файла виджета
 * @param widgetTemplateDraftId - ID черновика
 * @param widgetTemplateId - ID исходного виджета (resourceId)
 * @param fileId - ID файла (assetId), который нужно удалить
 */
export const deleteWidgetTemplateFileRequest = async (
  widgetTemplateDraftId: string,
  widgetTemplateId: string,
  fileId: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");

  if (!accessToken) {
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response: Response = await fetch(
        `${API_URL}/assets/WIDGET_TEMPLATE/${widgetTemplateId}/drafts/${widgetTemplateDraftId}`,
        { method: "DELETE", headers },
      );

      if (response.ok) {
        const data = response.status !== 204 ? await response.json() : null;

        store.dispatch(
          openSnackBarAction(
            SnackType.success,
            "File deleted successfully",
            true,
          ),
        );
        return data || true;
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete file");
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(
          SnackType.error,
          "Oops, failed to delete file!",
          true,
        ),
      );
      return console.log(e);
    }
  }
};
