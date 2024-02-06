import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { createCompanyRequest } from '@/src/requests/createCompanyRequest';
import { getComponentDraft } from '@/src/requests/Components/getComponents';
import { RooteState } from '../../store';
import { componentListGet } from '../../counter/componentListSlice';
import { Component, componentGet } from '../../counter/componentSlice';
import { getCurrentComponentDraft } from '@/src/requests/Components/getCurrentComponentDraft';

export const getCurrentComponent =
  (
    draftId: string,

  ): ThunkAction<void, RooteState, unknown, PayloadAction<Component>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getCurrentComponentDraft(
        draftId,
      );
      if (data !== null) {
        dispatch(componentGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
