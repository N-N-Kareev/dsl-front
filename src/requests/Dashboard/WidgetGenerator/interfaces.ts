export interface WidgetGeneratorSettings {
  headerColor?: string;
  backgroundColor?: string;
  sliderColor?: string;
  showHeader?: boolean;
  fontStyle?: string;
  fontItalic?: boolean;
  fontUnderline?: boolean;
  fontColor?: string;
  fontSize?: number;
  clickBlockColor?: string;
  showAll?: boolean;
  multipleChoice?: boolean;
  checkboxColor?: string;
  icon?: string;
  searchByClickOnButton?: boolean;
  activeSelect?: string;
}

export interface WidgetGeneratorMapping {
  storageId?: string;
  tableName?: string;
  columnName?: string;
}
