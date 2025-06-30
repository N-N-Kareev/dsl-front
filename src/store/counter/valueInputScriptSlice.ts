import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ValueInputItem {
  id: string;
  value: string;
}

interface ValueInputState {
  values: ValueInputItem[];
}

const initialState: ValueInputState = {
  values: [],
};

export const valueInputScriptSlice = createSlice({
  name: "valueInputScript",
  initialState,
  reducers: {
    setValueInput(state, action: PayloadAction<ValueInputItem>) {
      const index = state.values.findIndex(
        (item) => item.id === action.payload.id,
      );
      if (index >= 0) {
        state.values[index].value = action.payload.value;
      } else {
        state.values.push(action.payload);
      }
    },
    deleteValueInput(state, action: PayloadAction<string>) {
      state.values = state.values.filter((item) => item.id !== action.payload);
    },
    resetValueInputs(state) {
      state.values = [];
    },
  },
});

export const { setValueInput, deleteValueInput, resetValueInputs } =
  valueInputScriptSlice.actions;

export default valueInputScriptSlice.reducer;
