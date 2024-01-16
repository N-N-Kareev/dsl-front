import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { initialState } from '../initialState';


export enum SnackType {
    error='error',
    warning='warning',
    info='info',
    success='success',
}
export interface SnackBar {
  type: SnackType | undefined;
  text: string | undefined;
  isOpen: boolean
}


export const snackBarSlice = createSlice({
  name: 'snackBar',
  initialState: initialState.snackBar,
  reducers: {
    openSnackBar: (state, action: PayloadAction<SnackBar>) => {
        console.log('asdasdasdsa')
      const { payload } = action;
      console.log(payload)
      return (state = { ...payload });
    },
    closeSnackBar: (state) => {
        state.isOpen=false
        state.text=undefined
        state.type=undefined
        return state;
      },
  }
});

export const { openSnackBar,closeSnackBar } =
snackBarSlice.actions;
