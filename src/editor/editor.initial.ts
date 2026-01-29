import { EditorState } from "./editor.types";

export const editorInitialState: EditorState = {
  activeTargetSection: "BLOCK",

  activeSectionId: null,
  activeTabId: null,

  selectedElementId: null,
};
