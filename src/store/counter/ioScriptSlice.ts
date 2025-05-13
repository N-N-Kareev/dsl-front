import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { BlockSection } from "./scriptBlockDraftSlice";
import { initialState } from "../initialState";

interface IO {
  color: string;
  id: string;
  index: number;
  type: string;
}

export interface IOScript {
  id: string;
  type: string;
  io: IO[];
  blockSections: BlockSection[];
  configurationSections: BlockSection[];
}

export const ioScriptSlice = createSlice({
  name: "ioScript",
  initialState: initialState.ioScript,
  reducers: {
    getIOScript: (_state, action: PayloadAction<IOScript>) => {
      return action.payload;
    },
  },
});

export const { getIOScript } = ioScriptSlice.actions;
