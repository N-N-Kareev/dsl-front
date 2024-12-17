import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { createComponentDraftRequest } from "@/src/requests/createComponentDraftRequest";
import { addComponent } from "../counter/componentListSlice";
import { Component } from "../counter/componentSlice";

export const createComponentDraft =
  (
    widgetTemplateDraftId: string,
    name: string,
    dataArg: string,
    selector: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Component>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await createComponentDraftRequest(
        widgetTemplateDraftId,
        name,
        dataArg,
        selector,
      );
      if (data !== null) {
        dispatch(addComponent(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
