import {
  ComponentType,
  MetadataMap,
  ValueMap,
  ElementDraft,
} from "./componentTypes";

export const ELEMENT_DEFAULTS = {
  LABEL: {
    metadata: { text: "Label" },
    value: {},
    width: 12,
    height: 1,
  },
  TEXT: {
    metadata: { color: "#000000" },
    value: { value: "" },
    width: 12,
    height: 1,
  },
  COLOR: {
    metadata: {},
    value: { value: "#ffffff" },
    width: 6,
    height: 1,
  },
  SELECT: {
    metadata: { items: ["Option 1"], multiple: false },
    value: { values: [] },
    width: 12,
    height: 1,
  },
  NUMBER: {
    metadata: { step: 1, min: 0, max: 100 },
    value: { value: 0 },
    width: 6,
    height: 1,
  },
  RANGE: {
    metadata: { step: 1, min: 0, max: 100, text: "" },
    value: { value: 50 },
    width: 12,
    height: 1,
  },
  CHECKBOX: {
    metadata: { text: "Checkbox", color: "#000000" },
    value: { value: false },
    width: 12,
    height: 1,
  },
  TOGGLE: {
    metadata: { text: "Toggle", color: "#000000" },
    value: { value: false },
    width: 6,
    height: 1,
  },
  FILE: {
    metadata: { multiple: false },
    value: {},
    width: 12,
    height: 1,
  },

  // SELECT_MENU: {
  //   metadata: {},
  //   value: { values: [] },
  //   width: 12,
  //   height: 1,
  // },
  // REDACTOR: {
  //   metadata: {},
  //   value: { value: "" },
  //   width: 12,
  //   height: 3,
  // },
  // CIRCLE_IMAGE: {
  //   metadata: {},
  //   value: {},
  //   width: 4,
  //   height: 4,
  // },
  // PHONE: {
  //   metadata: {},
  //   value: { value: "" },
  //   width: 12,
  //   height: 1,
  // },
  // BUTTON: {
  //   metadata: {},
  //   value: { items: ["Click me"] },
  //   width: 6,
  //   height: 1,
  // },
  // ICON: {
  //   metadata: {},
  //   value: {},
  //   width: 2,
  //   height: 2,
  // },
  // LINK: {
  //   metadata: {
  //     target: "BLANK",
  //   },
  //   value: {
  //     name: "name",
  //     value: "https://example.com",
  //   },
  //   width: 12,
  //   height: 1,
  // },
  // PASSWORD: {
  //   metadata: {},
  //   value: { value: "" },
  //   width: 12,
  //   height: 1,
  // },
  // EMAIL: {
  //   metadata: {},
  //   value: { value: "" },
  //   width: 12,
  //   height: 1,
  // },
  // VIEW_DOC: {
  //   metadata: {},
  //   value: {},
  //   width: 12,
  //   height: 6,
  // },
  // LINES: {
  //   metadata: {},
  //   value: {},
  //   width: 12,
  //   height: 1,
  // },
  // LOGIN: {
  //   metadata: {},
  //   value: {},
  //   width: 12,
  //   height: 2,
  // },
  // PROGRESS: {
  //   metadata: {},
  //   value: { value: 0 },
  //   width: 12,
  //   height: 1,
  // },
  // DATE: {
  //   metadata: { type: "DATE" },
  //   value: {},
  //   width: 12,
  //   height: 1,
  // },
  // COUNTER: {
  //   metadata: {
  //     step: 1,
  //   },
  //   value: { value: 0 },
  //   width: 6,
  //   height: 1,
  // },
} as const satisfies {
  [K in ComponentType]: {
    metadata: MetadataMap[K];
    value: ValueMap[K];
    width: number;
    height: number;
  };
};

export function buildDefaultElementDraft<T extends ComponentType>(
  type: T,
  name: string,
): ElementDraft<T> {
  const cfg = ELEMENT_DEFAULTS[type];
  return {
    type,
    metadata: { ...cfg.metadata },
    value: { ...cfg.value },
    name,
    x: 0,
    y: 0,
    width: cfg.width,
    height: cfg.height,
  } as ElementDraft<T>;
}
