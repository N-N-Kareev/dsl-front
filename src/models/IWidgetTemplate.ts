import React from "react";

export type IconType = (props: React.ComponentProps<"svg">) => JSX.Element;
export type ImgType = (props: React.ComponentProps<"img">) => JSX.Element;

export type WidgetType =
  | "PIE_CHART"
  | "LINE_CHART"
  | "BAR_CHART"
  | "TABLE"
  | "INFO_BLOCK";

export interface IWidgetTemplate {
  icon: IconType | ImgType;
  type: WidgetType;
  widgetTemplateId: string;
  preferredWidth: number;
  preferredHeight: number;
  widgetId?: string;
}

export interface IWidgetMappingFilter {
  draftId: string;
  type: "BY_PARAMETER" | "BY_VALUE" | "BY_INDEX";
  compareType: string;
  dashboardParameterDraftId: string;
  value: string;
}

export interface IWidgetMappings {
  mappings: {
    draftId: string;
    widgetTemplateMappingId: string;
    index: number;
    storageId: string;
    tableName: string;
    columnName: string;
    filterConjunctionType: string;
    filterLastOnly: boolean;
    filters: IWidgetMappingFilter[];
    databaseId: string;
  }[];
}
