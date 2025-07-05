import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { BlockSection } from "./scriptBlockDraftSlice";
import { initialState } from "../initialState";

interface IO {
  id: string;
  index: number;
  type: "OUTPUT" | "INPUT";
  color: string;
  label: string;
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
      console.log("getIOScript action payload:", action.payload);
      return action.payload;
    },
  },
});

export const { getIOScript } = ioScriptSlice.actions;
