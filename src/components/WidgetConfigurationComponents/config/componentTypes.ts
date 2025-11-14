export type ComponentDragType = keyof typeof typeMap;

// Глобальные типы компонентов для конфигурации
export type ComponentType =
  | "LABEL"
  | "TEXT"
  | "COLOR"
  | "SELECT"
  | "NUMBER"
  | "RANGE"
  | "CHECKBOX"
  | "TOGGLE"
  | "FILE";
// Добавить другие типы по мере необходимости

export interface MetadataMap {
  LABEL: { text: string };
  TEXT: { color: string };
  COLOR: {};
  SELECT: { items: string[]; multiple: boolean };
  NUMBER: { step: number; min: number; max: number };
  RANGE: { step: number; min: number; max: number; text: string };
  CHECKBOX: { text: string; color: string };
  TOGGLE: { text: string; color: string };
  FILE: { multiple: boolean };

  // REDACTOR: {};
  // CIRCLE_IMAGE: {};
  // PHONE: {};
  // ICON: {};
  // LINK: {
  //   // url: string;
  //   // text: string;
  //   target: "SELF" | "BLANK";
  // };
  // PASSWORD: {};
  // EMAIL: {};
  // VIEW_DOC: {};
  // LINES: {};
  // LOGIN: {};
  // PROGRESS: {};
  // DATE: {};
  // COUNTER: {
  //   // min: number;
  //   // max: number;
  //   step: number;
  // };
}

export interface ValueMap {
  LABEL: {};
  TEXT: { value: string };
  COLOR: { value: string };
  SELECT: { values: string[] };
  NUMBER: { value: number };
  RANGE: { value: number };
  CHECKBOX: { value: boolean };
  TOGGLE: { value: boolean };
  FILE: {};

  // REDACTOR: { value: string };
  // CIRCLE_IMAGE: {};
  // PHONE: { value: string };
  // ICON: {};
  // LINK: {
  //   name: string;
  //   value: string;
  // };
  // PASSWORD: { value: string };
  // EMAIL: { value: string };
  // VIEW_DOC: {};
  // LINES: {};
  // LOGIN: {};
  // PROGRESS: { value: number };
  // DATE: {};
  // COUNTER: { value: number };
}

export interface ElementDraft<T extends ComponentType> {
  draftId: string;
  type: T;
  metadata: MetadataMap[T];
  value: ValueMap[T];
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export type CreateElementDraftDTO = ElementDraft<ComponentType>;

// Карта: что из grape-компонентов мапится в scriptWizard-компоненты:
export const typeMap = {
  "label-text": "LABEL",
  "text-input": "TEXT",
  color: "COLOR",
  "custom-select": "SELECT",
  Number: "NUMBER",
  range: "RANGE",
  "single-checkbox": "CHECKBOX",
  switch: "TOGGLE",
  "mui-upload": "FILE",
} as const satisfies Record<string, ComponentType>;
