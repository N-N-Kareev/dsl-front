import { ComponentsSection } from "@/src/components/Dashboards/Sidebar/components/Settings/Sections/ComponentsSection";
import { FilterSection } from "@/src/components/Dashboards/Sidebar/components/Settings/Sections/FilterSection";
import { WidgetConfigurationSection } from "@/src/components/Dashboards/Sidebar/components/Settings/Sections/WidgetConfigurationSection";

export const sectionOptions: any[] = [
  {
    value: "components",
    label: "Components",
  },
  {
    value: "css",
    label: "CSS UI",
  },
  {
    value: "filter",
    label: "Filter",
  },
];

export const nameToSectionMap: Record<
  string,
  React.FC<{
    widgetDraftId: string;
    setIsScriptListOpen: (value: boolean) => void;
    setComponentId: React.Dispatch<React.SetStateAction<string | null>>;
  }>
> = {
  components: (props) => ComponentsSection({ ...props }),
  css: (props) => WidgetConfigurationSection({ ...props }),
  filter: FilterSection,
};

export const componentsOptions: any[] = [
  {
    label: "Components#",
    value: "1",
  },
  {
    label: "Components2",
    value: "2",
  },
  {
    label: "Components3",
    value: "3",
  },
];

export const fontOptions: any[] = [
  {
    label: "Normal",
    value: "normal",
  },
  {
    label: "Medium",
    value: "medium",
  },
  {
    label: "Semibold",
    value: "semibold",
  },
  {
    label: "Bold",
    value: "bold",
  },
];

export const backgroundFillTypeOptions: any[] = [
  {
    label: "Solid",
    value: "solid",
  },
  { label: "Dashed", value: "dashed" },
  { label: "Dotted", value: "dotted" },
  { label: "Double", value: "double" },
  { label: "Groove", value: "groove" },
  { label: "Ridge", value: "ridge" },
  { label: "Inset", value: "inset" },
  { label: "Outset", value: "outset" },
];
