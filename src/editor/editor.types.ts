// export type EditorSectionType = "BLOCK" | "CONFIGURATION";

// export interface EditorElement {
//   draftId: string;
//   type: string;
//   name: string;
//   x: number;
//   y: number;
//   width: number;
//   height: number;
//   metadata?: any;
//   value?: any;
// }

// export interface EditorTab {
//   draftId: string;
//   name: string;
//   elements: EditorElement[];
// }

// export interface EditorSection {
//   draftId: string;
//   type: EditorSectionType;
//   name: string;
//   tabs: EditorTab[];
// }

export type EditorTargetSection = "BLOCK" | "CONFIGURATION";

export interface EditorState {
  activeTargetSection: EditorTargetSection;

  activeSectionId: string | null;
  activeTabId: string | null;

  selectedElementId: string | null;
}
