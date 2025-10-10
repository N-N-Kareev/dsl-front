import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface SelectedElementState {
  elementId: string | null; // id выбранного элемента
  elementType?: string; // тип компонента
}

const initialState: SelectedElementState = {
  elementId: null,
};

export const selectedElementSlice = createSlice({
  name: "selectedElement",
  initialState,
  reducers: {
    selectElement: (state, action: PayloadAction<string | null>) => {
      state.elementId = action.payload;
    },
  },
});

export const { selectElement } = selectedElementSlice.actions;

export default selectedElementSlice.reducer;
