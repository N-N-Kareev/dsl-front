import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { updateWidgetTemplateDraftRequest } from "@/src/requests/updateWidgetTemplateDraftRquest";
import {
  WidgetTemplateDraft,
  widgetTemplateDraftUpdate,
} from "../counter/widgetTemplateDraftSlice";

export const updateWidgetTemplateDraft =
  (
    widgetTemplateId: string,
    name: string,
    description: string,
    departmentId: string | null,
    groupId: string,
    publicOrAutorization: boolean,
  ): ThunkAction<
    Promise<WidgetTemplateDraft>, // Измените возвращаемый тип
    RooteState,
    unknown,
    PayloadAction<WidgetTemplateDraft>
  > =>
  async (dispatch): Promise<WidgetTemplateDraft> => {
    try {
      const data = await updateWidgetTemplateDraftRequest(
        widgetTemplateId,
        name,
        description,
        departmentId,
        groupId,
        publicOrAutorization,
      );

      console.log("Update Widget Template Draft Data:", data);

      if (data !== null) {
        dispatch(widgetTemplateDraftUpdate(data));
        return data; // Явно возвращаем данные
      }
      throw new Error("Failed to update widget template draft");
    } catch (e) {
      console.error("Error in updateWidgetTemplateDraft:", e);
      throw e;
    }
  };
// export const updateWidgetTemplateDraft =
//   (
//     widgetTemplateId: string,
//     name: string,
//     description: string,
//     departmentId: string | null,
//     groupId: string,
//     publicOrAutorization: boolean,
//   ): ThunkAction<
//     void,
//     RooteState,
//     unknown,
//     PayloadAction<WidgetTemplateDraft>
//   > =>
//   async (dispatch): Promise<void | unknown> => {
//     try {
//       const data = await updateWidgetTemplateDraftRequest(
//         widgetTemplateId,
//         name,
//         description,
//         departmentId,
//         groupId,
//         publicOrAutorization,
//       );

//       console.log(" Test Data 1 ", data);
//       if (data !== null) {
//         console.log(" Test Data 2", data);

//         dispatch(widgetTemplateDraftUpdate(data));
//         return data;
//       }
//     } catch (e) {
//       return console.log(e);
//     }
//   };
