import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialState } from "../initialState";
import { Component } from "./componentSlice";

export const ComponentListSlice = createSlice({
  name: "componentList",
  initialState: initialState.componentList,
  reducers: {
    componentListGet: (state, action: PayloadAction<Component[]>) => {
      const { payload } = action;
      return (state = [...payload]);
    },
    addComponent: (state, action: PayloadAction<Component>) => {
      const { payload } = action;
      state.push(payload);
    },
    updateComponent: (state, action: PayloadAction<Component>) => {
      const { payload } = action;
      const index = state.findIndex(
        (component) => component.draftId === payload.draftId,
      );

      if (index !== -1) {
        state[index] = payload;
      }
    },
  },
});

export const { componentListGet, addComponent, updateComponent } =
  ComponentListSlice.actions;
