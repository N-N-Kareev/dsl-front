import { RooteState } from "@/src/store/store";

export const selectEditor = (s: RooteState) => s.editor;

export const selectActiveTabElements = (s: RooteState) => {
  const ed = s.editor;
  const draft = s.scriptBlockDraft;
  if (!draft) return [];

  const sections =
    ed.activeTargetSection === "BLOCK"
      ? draft.blockSections
      : draft.configurationSections;

  const section = sections.find((s) => s.draftId === ed.activeSectionId);

  const tab = section?.tabs.find((t) => t.draftId === ed.activeTabId);

  return tab?.elements || [];
};
