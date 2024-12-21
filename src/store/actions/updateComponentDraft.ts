import { PayloadAction, ThunkAction } from "@reduxjs/toolkit";
import { RooteState } from "../store";
import { updateComponent } from "../counter/componentListSlice";
import { Component } from "../counter/componentSlice";
import { updateComponentDraftRequest } from "@/src/requests/updateComponentDraftRequest";

export const updateComponentDraft =
  (
    componentDraftId: string,
    name: string,
    dataArg: string,
    selector: string,
  ): ThunkAction<void, RooteState, unknown, PayloadAction<Component>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await updateComponentDraftRequest(
        componentDraftId,
        name,
        dataArg,
        selector,
      );
      if (data !== null) {
        dispatch(updateComponent(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
