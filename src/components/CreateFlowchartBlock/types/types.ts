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
