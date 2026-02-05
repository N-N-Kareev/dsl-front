import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { editorInitialState } from "./editor.initial";
import { EditorTargetSection } from "./editor.types";

const editorSlice = createSlice({
  name: "editor",
  initialState: editorInitialState,
  reducers: {
    setActiveContext(
      state,
      action: PayloadAction<{
        target: EditorTargetSection;
        sectionId: string;
        tabId: string;
      }>,
    ) {
      state.activeTargetSection = action.payload.target;
      state.activeSectionId = action.payload.sectionId;
      state.activeTabId = action.payload.tabId;
    },

    selectElement(state, action: PayloadAction<string | null>) {
      state.selectedElementId = action.payload;
    },
  },
});

export const { setActiveContext, selectElement } = editorSlice.actions;
export default editorSlice.reducer;
