import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initialState } from "../initialState";

// export interface ScriptInstanceDraft {
//   draftId: string;
//   executionType: "ONCE" | "SCHEDULED";
//   schedulerEnabled: boolean;
//   elements?: any[];
// }

export interface ScriptInstanceDraft {
  draftId: string;
  sourceId: string;
  executionType: "ONCE" | "FIXED_DELAY" | "CRON";
  schedulerEnabled: boolean;
  fixedMinutes?: number;
  cron?: string;
}

export const scriptInstanceDraftSlice = createSlice({
  name: "scriptInstanceDraft",
  initialState: initialState.scriptInstanceDraft as ScriptInstanceDraft,
  reducers: {
    setScriptInstanceDraft: (
      state,
      action: PayloadAction<ScriptInstanceDraft>,
    ) => {
      return action.payload;
    },

    clearScriptInstanceDraft: () => ({}) as ScriptInstanceDraft,
  },
});

export const { setScriptInstanceDraft, clearScriptInstanceDraft } =
  scriptInstanceDraftSlice.actions;

export default scriptInstanceDraftSlice.reducer;
