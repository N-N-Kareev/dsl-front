import { InitiatorActionEnum } from "./types";

export const selectInitiatorAction: InitiatorActionEnum[] = [
  { value: "NONE", label: "NONE" },
  {
    value: "START_SCRIPT_INSTANCE_BY_CLICK",
    label: "START SCRIPT INSTANCE BY CLICK",
  },
  {
    value: "POPUP_WIDGET",
    label: "POPUP WIDGET",
  },
  {
    value: "START_FLOW_CHART",
    label: "START FLOW CHART",
  },
  {
    value: "START_SCRIPT_INSTANCE_BY_INIT",
    label: "START SCRIPT INSTANCE BY INIT",
  },
  {
    value: "OPEN_DASHBOARD",
    label: "OPEN DASHBOARD",
  },
  { value: "POPUP_DASHBOARD", label: "POPUP DASHBOARD" },
  {
    value: "FILTER_MAPPING_DATA",
    label: "FILTER MAPPING DATA",
  },
];
