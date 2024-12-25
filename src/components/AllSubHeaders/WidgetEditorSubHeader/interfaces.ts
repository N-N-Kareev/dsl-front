import { WidgetTemplateDraft } from "@/src/store/counter/widgetTemplateDraftSlice";
import { WidgetTemplateFile } from "@/src/store/counter/widgetTemplateFilesSlice";
import React from "react";

export interface Props {
  cssContent: string;
  pageName: string;
  displaysOption: boolean;
  setDisplaysOption: React.Dispatch<React.SetStateAction<boolean>>;
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
  description: string;
  setDescription: React.Dispatch<React.SetStateAction<string>>;
  cssClass: string;
  setCssClass: React.Dispatch<React.SetStateAction<string>>;
  data: string;
  setData: React.Dispatch<React.SetStateAction<string>>;
  svg: string;
  setSvg: React.Dispatch<React.SetStateAction<string>>;
  html: string;
  js: string;
  widgetTemplateId: string | null;
  widgetTemplateDraft: WidgetTemplateDraft;
  widgetTemplateFiles: WidgetTemplateFile[];
  departmentId: string | null;
  openInfoModal: boolean;
  openMappingEditor: () => void;
  setOpenInfoModal: React.Dispatch<React.SetStateAction<boolean>>;
  isNew: boolean;
}
