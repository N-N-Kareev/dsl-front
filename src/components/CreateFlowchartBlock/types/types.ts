export type WidgetType = "LABEL" | "INPUT" | "SELECT"; // и т.д.

export interface WidgetTemplate {
  type: WidgetType;
  name: string;
}

export interface BlockElement {
  id: string;
  type: WidgetType;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ElementType {
  id: string;
  type: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ElementType {
  id: string;
  type: string;
  metadata: Record<string, any>;
  value: Record<string, any>;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fileVersion: string;
  scriptInstanceConfSourceId: string;
  scriptInstanceConfDraftId: string;
  scriptInstanceConfId: string;
  scriptInstanceFileVersionId: string;
}

export interface BlockTab {
  id: string;
  index: number;
  name: string;
  elements: ElementType[];
}

export interface BlockSection {
  id: string;
  type: string;
  index: number;
  name: string;
  columns: number;
  rows: number;
  tabs: BlockTab[];
}

export interface IOItem {
  id: string;
  index: number;
  type: string;
  color: string;
  label: string;
  fileVersion: string;
}

export interface BlockData {
  id: string;
  type: string;
  title?: string; // под будущую поддержку title
  description?: string;
  icon?: string;
  content: Record<string, any>;
  fileVersion: string;
  io: IOItem[];
  blockSections: BlockSection[];
  configurationSections: ConfigurationSectionDTO[];
}

export type ConfigurationSectionDTO = {
  id: string;
  type: string; // "BLOCK"
  index: number;
  name: string; // это заголовок
  columns: number;
  rows: number;
  tabs: {
    id: string;
    index: number;
    name: string; // это название таба
    elements: Array<any>;
  }[];
};

export interface DropElement {
  type: string;
  // text: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}
