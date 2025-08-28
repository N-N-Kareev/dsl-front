import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface GrapeComponent {
  id: string;
  type: string;
  label: string;
  category: string;
}

interface GrapeComponentsState {
  components: GrapeComponent[];
}

const initialState: GrapeComponentsState = {
  components: [
    {
      id: "text-component",
      type: "text",
      label: "Text Block",
      category: "Basic",
    },
  ],
};

export const grapeComponentsSlice = createSlice({
  name: "grapeComponents",
  initialState,
  reducers: {
    addGrapeComponent: (state, action: PayloadAction<GrapeComponent>) => {
      state.components.push(action.payload);
    },
    setGrapeComponents: (state, action: PayloadAction<GrapeComponent[]>) => {
      state.components = action.payload;
    },
  },
});

export const { addGrapeComponent, setGrapeComponents } =
  grapeComponentsSlice.actions;

export default grapeComponentsSlice.reducer;
