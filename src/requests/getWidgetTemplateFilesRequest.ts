// src/requests/getWidgetTemplateFilesRequest.ts

import { openSnackBarAction } from "../store/actions/openSnackBar";
import { SnackType } from "../store/counter/snackBarSlice";
import { store } from "../store/store";

// ДЛЯ ЧЕРНОВИКОВ (EditWidget) - уже существует
export const getWidgetTemplateFilesRequest = async (
  widgetTemplateDraftId: string,
  widgetTemplateId?: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    //window.open(redirectUrl);
    return null;
  } else {
    const headers = {
      Authorization: `Bearer ${accessToken}`,
    };

    try {
      const response: Response = await fetch(
        widgetTemplateId
          ? `${API_URL}/assets/WIDGET_TEMPLATE/${widgetTemplateId}/drafts/${widgetTemplateDraftId}/FILES`
          : `${API_URL}/assets/WIDGET_TEMPLATE/${widgetTemplateDraftId}/drafts/${widgetTemplateDraftId}/FILES`,
        {
          method: "GET",
          headers,
        },
      );

      const data = await response.json();

      if (response.ok) {
        return data;
      }
    } catch (e) {
      store.dispatch(
        openSnackBarAction(
          SnackType.error,
          "Oops, something went wrong!",
          true,
        ),
      );
      return console.log(e);
    }
  }
};

export const getPublishedWidgetTemplateFilesRequest = async (
  widgetTemplateId: string,
  fileVersion: string,
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const accessToken = sessionStorage.getItem("accessToken");
  const redirectUrl = String(process.env.NEXT_PUBLIC_REDIRECT_URL);

  if (!accessToken) {
    return null;
  }

  const headers = {
    Authorization: `Bearer ${accessToken}`,
  };

  try {
    // API с fileVersion
    const response: Response = await fetch(
      `${API_URL}/assets/WIDGET_TEMPLATE/${widgetTemplateId}/versions/${fileVersion}/FILES`,
      {
        method: "GET",
        headers,
      },
    );

    const data = await response.json();

    if (response.ok) {
      console.log("✅ Published widget files metadata loaded:", data);
      return data;
    } else {
      console.error("❌ Failed to load published widget files:", data);
      return null;
    }
  } catch (e) {
    store.dispatch(
      openSnackBarAction(SnackType.error, "Failed to load widget files", true),
    );
    console.error("❌ Request error:", e);
    return null;
  }
};
