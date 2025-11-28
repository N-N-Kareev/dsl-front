import React, { useState } from "react";
import { Stack, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Button } from "@/src/components/UI/Button/Button";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { Select } from "@/src/components/UI/Select/Select";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { saveConnectionScriptAndComponentRequest } from "@/src/requests/Script/saveConnectionScriptAndComponentRequest";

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
  { value: "POPUP_DASHBOARD", label: "POPUP DASHBOARD" },
  {
    value: "FILTER_MAPPING_DATA",
    label: "FILTER MAPPING DATA",
  },
];

interface SetEventProps {
  widgetDraftId: string;
  componentId: string | null;
  onClose: () => void;
  onBack: () => void;
  scriptInstanceId: string;
  outputScriptBlockIoId: string;
  inputScriptBlockIoId: string;
}

export const SetEvent: React.FC<SetEventProps> = ({
  widgetDraftId,
  componentId,
  onClose,
  onBack,
  scriptInstanceId,
  outputScriptBlockIoId,
  inputScriptBlockIoId,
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

  const { widgets } = useAppSelector((state) => state.dashboard);

  const selectWidgets = widgets.map((widget) => ({
    value: String(widget.sourceId),
    label: widget.name,
    widgetTemplateId: widget.widgetTemplateId,
  }));

  const getWidgetTemplateId = (widgetId: string) => {
    const widget = widgets.find((w) => w.id === widgetId);
    return widget ? widget.widgetTemplateId : undefined;
  };

  const components = useSelector((state: State) => state.componentList);

  const selectComponents = components.map((component) => ({
    value: component?.sourceId,
    label: component?.name,
  }));

  const onConnect = async () => {
    const widgetTemplateId = getWidgetTemplateId(widgetDraftId);
    if (selectedTrigger && selectedWidget && selectedComponent && componentId) {
      await saveConnectionScriptAndComponentRequest(
        widgetDraftId,
        componentId,
        scriptInstanceId,
        outputScriptBlockIoId,
        selectedTrigger.value,
        selectedWidget.value,
        selectedComponent.value,
        inputScriptBlockIoId,
      );
    }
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
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <TypographyMontserrat400 sx={{ fontSize: "15px" }}>
          Scripts
        </TypographyMontserrat400>
        <IconButton onClick={onClose} sx={{ color: "#ffffff" }}>
          <CloseIcon />
        </IconButton>
      </Stack>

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
          onChange={setSelectedTrigger}
          placeholder="Select Event Trigger..."
        />
      </Stack>
      <Stack sx={{ marginTop: 3 }}>
        <TypographyMontserrat400 sx={{ marginBottom: 1 }}>
          Widget Name
        </TypographyMontserrat400>
        <Select
          options={selectWidgets}
          activeOption={selectedWidget}
          onChange={setSelectedWidget}
          placeholder="Select Widget Name..."
        />
      </Stack>
      <Stack sx={{ marginTop: 3 }}>
        <TypographyMontserrat400 sx={{ marginBottom: 1 }}>
          Component Name
        </TypographyMontserrat400>
        <Select
          options={selectComponents}
          activeOption={selectedComponent}
          onChange={setSelectedComponent}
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
