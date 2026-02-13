import React, { useState } from "react";
import { Stack } from "@mui/material";
import { Button } from "@/src/components/UI/Button/Button";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { Select } from "@/src/components/UI/Select/Select";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { saveConnectionScriptAndComponentRequest } from "@/src/requests/Script/saveConnectionScriptAndComponentRequest";
import { ConnectScriptConfig } from "../models/types";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";

interface OptionType {
  value: string;
  label: string;
}

const selectInitiatorAction: OptionType[] = [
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
  {
    value: "POPUP_DASHBOARD",
    label: "POPUP DASHBOARD",
  },
  {
    value: "FILTER_MAPPING_DATA",
    label: "FILTER MAPPING DATA",
  },
];

interface SetEventProps {
  widgetDraftId: string;
  componentId: string | null;
  config: ConnectScriptConfig;
  updateConfig: (patch: Partial<ConnectScriptConfig>) => void;
  onBack: () => void;
}

export const SetEventSection: React.FC<SetEventProps> = ({
  widgetDraftId,
  componentId,
  config,
  updateConfig,
  onBack,
}) => {
  const [selectedTrigger, setSelectedTrigger] = useState<
    OptionType | undefined
  >(undefined);
  const [selectedWidget, setSelectedWidget] = useState<OptionType | undefined>(
    undefined,
  );
  const [selectedComponent, setSelectedComponent] = useState<
    OptionType | undefined
  >(undefined);
  const { tempDashboard } = useAppSelector((state) => state.dashboard);

  const { data: componentsResponse } =
    dashboardsAPI.useGetWidgetDraftComponentsQuery(
      { widgetDraftId: selectedWidget?.value ?? "" },
      { skip: !selectedWidget?.value },
    );

  const { data } = dashboardsAPI.useGetDashboardDraftWidgetsQuery(
    { dashboardDraftId: tempDashboard?.draftId ?? "" },
    { skip: !tempDashboard?.draftId },
  );

  const widgets = data?.content ?? [];

  const AllComponentsInSelectedWidget =
    componentsResponse?.content.map((component) => ({
      value: component?.componentId,
      label: component?.name,
    })) ?? [];

  const allWidgetsInDashboardOptions: OptionType[] = widgets.map((widget) => ({
    value: String(widget.draftId),
    label: widget.name,
  }));

  // const getWidgetTemplateId = (widgetId: string) => {
  //   const widget = widgets.find((w) => w.id === widgetId);
  //   return widget ? widget.widgetTemplateId : undefined;
  // };s

  const onConnect = async () => {
    // const widgetTemplateId = getWidgetTemplateId(widgetDraftId);
    if (selectedTrigger && selectedWidget && selectedComponent && componentId) {
      await saveConnectionScriptAndComponentRequest({
        widgetDraftId,
        componentId,
        config,
      });
    }
  };

  // useEffect(() => {
  //   updateConfig({
  //     initiatorWidgetDraftId: widgetDraftId,
  //     initiatorComponentId: componentId,
  //   });
  // }, [widgetDraftId, componentId]);

  const setWidget = (widgetDraftId: string) => {
    updateConfig({
      initiatorWidgetDraftId: widgetDraftId,
    });
  };

  const setComponent = (componentId: string) => {
    updateConfig({ initiatorComponentId: componentId });
  };

  const setTrigger = (trigger: string) => {
    updateConfig({ initiatorAction: trigger });
  };

  return (
    <Stack
      sx={{
        // position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "#252a33",
        color: "#ffffff",
        padding: 3,
        zIndex: 20,
        display: "flex",
        flexDirection: "column",
        maxHeight: "100%",
      }}
    >
      <TypographyMontserrat400
        sx={{
          fontSize: "14px",
          color: "#3D8BFF",
          alignSelf: "flex-start",
          marginTop: "4vh",
        }}
      >
        Set Event
      </TypographyMontserrat400>
      <Stack sx={{ marginTop: 4 }}>
        <TypographyMontserrat400 sx={{ marginBottom: 1 }}>
          Event Trigger
        </TypographyMontserrat400>
        <Select
          options={selectInitiatorAction}
          activeOption={selectedTrigger}
          onChange={(option) => {
            setSelectedTrigger(option);
            setTrigger(option?.value ?? "");
          }}
          placeholder="Select Event Trigger..."
        />
      </Stack>
      <Stack sx={{ marginTop: 3 }}>
        <TypographyMontserrat400 sx={{ marginBottom: 1 }}>
          Widget Name
        </TypographyMontserrat400>
        <Select
          options={allWidgetsInDashboardOptions}
          activeOption={selectedWidget}
          onChange={(option) => {
            setSelectedWidget(option);
            setWidget(option?.value ?? "");
          }}
          placeholder="Select Widget Name..."
        />
      </Stack>
      <Stack sx={{ marginTop: 3 }}>
        <TypographyMontserrat400 sx={{ marginBottom: 1 }}>
          Component Name
        </TypographyMontserrat400>
        <Select
          options={AllComponentsInSelectedWidget}
          activeOption={selectedComponent}
          onChange={(option) => {
            setSelectedComponent(option);
            setComponent(option?.value ?? "");
          }}
          placeholder="Select Component Name..."
        />
      </Stack>

      <Stack
        sx={{
          paddingTop: 2,
          flexDirection: "column",
          justifyContent: "flex-end",
          marginTop: "10vh",
        }}
      >
        <Stack
          direction="row"
          sx={{ paddingTop: 2, justifyContent: "space-around" }}
        >
          <Button
            style={{
              backgroundColor: "#6C757D",
              width: "48%",
            }}
            onClick={() => {
              onBack();
            }}
          >
            <TypographyMontserrat400>Back</TypographyMontserrat400>
          </Button>
          <Button
            style={{
              backgroundColor: "#3D8BFF",
              width: "48%",
            }}
            onClick={() => onConnect()}
          >
            <TypographyMontserrat400>Save</TypographyMontserrat400>
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};
