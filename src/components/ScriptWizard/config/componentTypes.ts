export type ComponentDragType = keyof typeof typeMap;

// Глобальные типы компонентов для конфигурации
export type ComponentType =
  | "SELECT_MENU"
  | "CHECKBOX"
  | "REDACTOR"
  | "NUMBER"
  | "CIRCLE_IMAGE"
  | "TEXT"
  | "PHONE"
  | "BUTTON"
  | "TOGGLE"
  | "ICON"
  | "LINK"
  | "PASSWORD"
  | "EMAIL"
  | "RANGE"
  | "VIEW_DOC"
  | "LINES"
  | "COLOR"
  | "LOGIN"
  | "PROGRESS"
  | "DATE"
  | "LABEL"
  | "SELECT"
  | "FILE"
  | "COUNTER";
// Добавить другие типы по мере необходимости

export interface MetadataMap {
  SELECT_MENU: {
    // items: string[];
    // multiple: boolean
  };
  CHECKBOX: { text: string; color: string };
  REDACTOR: {};
  NUMBER: { step: number; min: number; max: number; placeholder: number };
  CIRCLE_IMAGE: {};
  TEXT: { color: string };
  PHONE: {};
  BUTTON: {
    items: {
      id: string;
      // image: string;
      name: string;
      color: string;
    }[];
  };
  TOGGLE: { text: string; color: string };
  ICON: {};
  LINK: {
    // url: string;
    // text: string;
    target: "SELF" | "BLANK";
  };
  PASSWORD: {};
  EMAIL: {};
  RANGE: { step: number; min: number; max: number; text: string };
  VIEW_DOC: {};
  LINES: {};
  COLOR: {};
  LOGIN: {};
  PROGRESS: {};
  DATE: {};
  LABEL: { text: string };
  SELECT: { items: string[]; multiple: boolean };
  FILE: { multiple: boolean };
  COUNTER: {
    // min: number;
    // max: number;
    step: number;
  };
}

export interface ValueMap {
  SELECT_MENU: { values: string[] };
  CHECKBOX: { value: boolean };
  REDACTOR: { value: string };
  NUMBER: { value: number };
  CIRCLE_IMAGE: {};
  TEXT: { value: string };
  PHONE: { value: string };
  BUTTON: { values: string[] };
  TOGGLE: { value: boolean };
  ICON: {};
  LINK: {
    name: string;
    value: string;
  };
  PASSWORD: { value: string };
  EMAIL: { value: string };
  RANGE: { value: number };
  VIEW_DOC: {};
  LINES: {};
  COLOR: { value: string };
  LOGIN: {};
  PROGRESS: { value: number };
  DATE: {};
  LABEL: string;
  SELECT: { values: string[] };
  FILE: {};
  COUNTER: { value: number };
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
  "text-input": "TEXT",
  "label-text": "LABEL",
  "text-redactor": "REDACTOR",
  password: "PASSWORD",
  email: "EMAIL",
  telephone: "PHONE",
  login: "LOGIN",
  "custom-select": "SELECT",
  "single-checkbox": "CHECKBOX",
  "custom-choice-chips": "SELECT_MENU",
  switch: "TOGGLE",
  Number: "NUMBER",
  range: "RANGE",
  counter: "COUNTER",
  "progress-bar": "PROGRESS",
  calendar: "DATE",
  color: "COLOR",
  "mui-upload": "FILE",
  "view-document": "VIEW_DOC",
  // Button: "BUTTON",
  "custom-button": "BUTTON",
  "mui-link": "LINK",
  "image-icon": "ICON",
  "circle-image": "CIRCLE_IMAGE",
} as const satisfies Record<string, ComponentType>;
