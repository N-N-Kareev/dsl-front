import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const updateWidgetDraftMapping = async (
  storageId: string | undefined,
  tableName: string | undefined,
  columnName: string | undefined,
  widgetDraftId: string | undefined,
  widgetMappingDraftId: string | undefined,
  filterConjunctionType: boolean,
  filterLastOnly: boolean | undefined,
  filterByUserId: boolean | undefined,
  filters: any,
) => {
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
        `${API_URL}/widget_drafts/${widgetDraftId}/mappings/${widgetMappingDraftId}`,
        {
          method: "PUT",
          headers,
          body: JSON.stringify({
            storageId,
            tableName,
            columnName,
            filterConjunctionType: filterConjunctionType ? "OR" : "AND",
            filterLastOnly,
            filterByUserId,
            filters,
          }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(SnackType.success, "Saved successfully", true),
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
