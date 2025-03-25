import {
  BarChartOutlineIcon,
  BasketIcon,
  ButtonElementIcon,
  CheckboxElementIcon,
  CheckBoxIcon,
  DashboardIcon,
  FileIcon,
  IconType,
  ImageElementIcon,
  LineChartOutlineIcon,
  PieChartOutlineIcon,
  RangeElementIcon,
  SelectElementIcon,
  StatusIcon,
  TextElementIcon,
  TimerOutlineIcon,
} from "@/assets/icons";

export type WidgetType =
  | "PIE_CHART"
  | "LINE_CHART"
  | "BAR_CHART"
  | "TABLE"
  | "INFO_BLOCK";

export interface IWidgetTemplate {
  icon: IconType;
  type: WidgetType;
  widgetTemplateId?: string;
  preferredWidth: number;
  preferredHeight: number;
  widgetId?: string;
  name?: string; // Добавляем name
  draftId?: string; // Добавляем draftId как опциональное
  cssClass?: string; // Если используется
  data?: any; // Если используется
}

export const widgets: IWidgetTemplate[] = [
  {
    icon: TimerOutlineIcon,
    preferredWidth: 800,
    preferredHeight: 400,
    type: "PIE_CHART",
  },
  {
    icon: PieChartOutlineIcon,
    preferredWidth: 800,
    preferredHeight: 400,
    type: "BAR_CHART",
  },
  {
    icon: LineChartOutlineIcon,
    preferredWidth: 800,
    preferredHeight: 400,
    type: "LINE_CHART",
  },
  {
    icon: DashboardIcon,
    preferredWidth: 800,
    preferredHeight: 400,
    type: "TABLE",
  },
  {
    icon: BarChartOutlineIcon,
    preferredWidth: 400,
    preferredHeight: 200,
    type: "INFO_BLOCK",
  },
];

export const elements = [
  {
    label: "Select",
    icon: SelectElementIcon,
  },
  {
    label: "Check-box",
    icon: CheckboxElementIcon,
  },
  {
    label: "Button",
    icon: ButtonElementIcon,
  },
  {
    label: "Text",
    icon: TextElementIcon,
  },
  {
    label: "Picture",
    icon: ImageElementIcon,
  },
  {
    label: "Range",
    icon: RangeElementIcon,
  },
];

export const data = [
  {
    id: 1,
    name: "Table 1 (Data)",
    type: "Data",
    bodyValues: ["Column1", "Column2", "Column3"],
  },
  {
    id: 2,
    name: "Table 2 (SQL)",
    type: "SQL",
    bodyValues: [
      {
        icon: BarChartOutlineIcon,
        name: "Product",
        children: [
          {
            icon: BasketIcon,
            name: "ProductID",
            primary: true,
            type: "int",
          },
          {
            icon: BasketIcon,
            name: "Name",
            primary: false,
            type: "int",
          },
          {
            icon: BasketIcon,
            name: "Price",
            primary: false,
            type: "int",
          },
        ],
      },
      {
        icon: BarChartOutlineIcon,
        name: "OrderLine",
        children: [
          {
            icon: BasketIcon,
            name: "OrderID",
            primary: false,
            type: "string",
          },
          {
            icon: BasketIcon,
            name: "ProductOrderID",
            primary: false,
            type: "string",
          },
          {
            icon: BasketIcon,
            name: "Quantity",
            primary: false,
            type: "string",
          },
        ],
      },
    ],
  },
  {
    id: 3,
    name: "Table 3 (Card)",
    type: "Card",
    bodyValues: [
      {
        icon: StatusIcon,
        name: "Status",
      },
      {
        icon: CheckBoxIcon,
        name: "Check-box",
      },
      {
        icon: FileIcon,
        name: "File",
      },
    ],
  },
];

export const groupStorage = [
  {
    groupId: "123",
    groupName: "Group 1",
    storages: data,
  },
  {
    groupId: "123123",
    groupName: "Group 2",
    storages: data,
  },
];

export const sqlData = [
  {
    icon: LineChartOutlineIcon,
    name: "Product",
  },
];
