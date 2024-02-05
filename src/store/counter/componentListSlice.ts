import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { initialState } from '../initialState';
import { Component } from './componentSlice';




export const ComponentListSlice = createSlice({
  name: 'componentList',
  initialState: initialState.componentList,
  reducers: {
    componentListGet: (state, action: PayloadAction<Component[]>) => {
      const { payload } = action;
      return (state = [...payload]);
    },
    // addCompany: (state, action: PayloadAction<Company>): Company => {
    //   const { payload } = action;
    //   return (state = payload);
    // }
  }
});

export const { componentListGet } = ComponentListSlice.actions;
