import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { store } from "@/src/store/store";

export const updateBlockContentRequest = async (
  scriptBlockDraftId: string,
  title: string,
  subTitle: string,
  text: string,
  type: string,
  showConfig: boolean,
  showScript: boolean,
  icon?: string,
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
        `${API_URL}/script_block_drafts/${scriptBlockDraftId}`,
        {
          method: "PUT",
          headers,
          body: JSON.stringify(
            type === "INPUT"
              ? {
                  icon: icon,
                  title: title,
                  subTitle: subTitle,
                  description: text,
                  script: showScript,
                  configuration: showConfig,
                }
              : type === "TWIN"
                ? {
                    title: title,
                    subTitle: subTitle,
                    text: text,
                  }
                : {
                    script: showScript,
                    configuration: showConfig,
                  },
          ),
        },
      );

      const data = await response.json();

      if (response.ok) {
        store.dispatch(
          openSnackBarAction(SnackType.success, "Successfully updated", true),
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
