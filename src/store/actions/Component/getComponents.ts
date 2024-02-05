import { PayloadAction, ThunkAction } from '@reduxjs/toolkit';
import { createCompanyRequest } from '@/src/requests/createCompanyRequest';
import { getComponentDraft } from '@/src/requests/Components/getComponents';
import { RooteState } from '../../store';
import { componentListGet } from '../../counter/componentListSlice';
import { Component } from '../../counter/componentSlice';

export const getComponents =
  (
    draftId: string,

  ): ThunkAction<void, RooteState, unknown, PayloadAction<Component[]>> =>
  async (dispatch): Promise<void | unknown> => {
    try {
      const data = await getComponentDraft(
        draftId,
      );
      console.log(data)
      if (data !== null) {
        dispatch(componentListGet(data));
      }
    } catch (e) {
      return console.log(e);
    }
  };
