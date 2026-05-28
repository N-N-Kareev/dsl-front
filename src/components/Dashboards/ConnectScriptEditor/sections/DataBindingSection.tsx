import React, { useState } from "react";
import { Stack, IconButton, Typography, Collapse, Switch } from "@mui/material";
import { Button } from "@/src/components/UI/Button/Button";
import { Select } from "@/src/components/UI/Select/Select";
import { ConnectScriptConfig } from "../models/types";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import { ShevronDownIcon } from "@/assets/icons";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";

interface Binding {
  componentParam: string;
  scriptIoId: string;
  type: "INPUT" | "OUTPUT";
}

export interface OptionType {
  value: string;
  label: string;
  type?: string;
}

interface Props {
  widgetDraftId: string;
  config: ConnectScriptConfig;
  updateConfig: (patch: Partial<ConnectScriptConfig>) => void;
  onNext?: () => void;
  onBack?: () => void;
}

export const DataBindingSection: React.FC<Props> = ({
  widgetDraftId,
  config,
  updateConfig,
  onBack,
  onNext,
}) => {
  const [componentParam, setComponentParam] = useState<OptionType | undefined>(
    undefined,
  );
  const [ioType, setIoType] = useState<"INPUT" | "OUTPUT">("INPUT");
  const [selectedIo, setSelectedIo] = useState<OptionType | undefined>(
    undefined,
  );

  const ioScript = useSelector((state: State) => state.ioScript);

  const { data: componentsResponse } =
    dashboardsAPI.useGetWidgetDraftComponentsQuery(
      { widgetDraftId: widgetDraftId ?? "" },
      { skip: !widgetDraftId },
    );

  console.log(componentsResponse);
  const htmlAttributes: OptionType[] = React.useMemo(() => {
    if (!componentsResponse?.content) return [];

    return componentsResponse.content.reduce<OptionType[]>((acc, component) => {
      if (!component.data) return acc;
      try {
        const parsedData = JSON.parse(component.data);

        const attributes = parsedData?.attributes;

        if (!attributes?.id) return acc;

        acc.push({
          value: attributes.id,
          label: attributes.type || attributes["data-component-type"],
        });
        console.log("___________-acc______", acc);
      } catch (e) {
        console.error("Failed to parse component data", component, e);
      }

      return acc;
    }, []);
  }, [componentsResponse]);

  const ioOptions: OptionType[] =
    ioScript?.io?.map((io) => ({
      value: io.id,
      label: io.label?.trim() ? io.label : io.id.slice(0, 8) + "...",
      type: io.type,
    })) ?? [];

  const handleAddBinding = () => {
    if (!selectedIo) {
      alert("Select script IO!");
      return;
    }

    const componentValue = componentParam?.value ?? "";
    console.log("component value:", componentValue);

    if (ioType === "INPUT") {
      updateConfig({
        inputBindings: {
          ...config.inputBindings,
          [selectedIo.value]: componentValue,
        },
      });
    } else {
      updateConfig({
        outputBindings: {
          ...config.outputBindings,
          [selectedIo.value]: componentValue,
        },
      });
    }

    setComponentParam(undefined);
    setSelectedIo(undefined);
  };

  const handleRemoveBinding = (
    scriptIoId: string,
    type: "INPUT" | "OUTPUT",
  ) => {
    if (type === "INPUT") {
      const newInputs = { ...config.inputBindings };
      delete newInputs[scriptIoId];
      updateConfig({ inputBindings: newInputs });
    } else {
      const newOutputs = { ...config.outputBindings };
      delete newOutputs[scriptIoId];
      updateConfig({ outputBindings: newOutputs });
    }
  };

  // Формируем список связок из DTO
  const allBindings: Binding[] = [
    ...Object.entries(config.inputBindings).map(([ioId, compParam]) => ({
      scriptIoId: ioId,
      componentParam: compParam,
      type: "INPUT" as const,
    })),
    ...Object.entries(config.outputBindings).map(([ioId, compParam]) => ({
      scriptIoId: ioId,
      componentParam: compParam,
      type: "OUTPUT" as const,
    })),
  ];

  const canProceed =
    Object.keys(config.inputBindings).length > 0 ||
    Object.keys(config.outputBindings).length > 0;

  return (
    <Stack spacing={2} sx={{ position: "relative", marginLeft: 1 }}>
      <Stack
        sx={{
          borderRadius: 2,
          p: 1,
          backgroundColor: "#2f3033",
        }}
      >
        <IconButton
          onClick={handleAddBinding}
          sx={{
            color: "#fff",
            backgroundColor: "#3D8BFF",
            borderRadius: "4px",
            alignSelf: "flex-end",
            marginRight: 1,
          }}
        >
          <AddIcon />
        </IconButton>

        {/* Форма */}
        <Stack spacing={1}>
          <Typography>Component Parameter</Typography>
          <Select
            options={htmlAttributes}
            activeOption={componentParam}
            placeholder="Select component parameter..."
            onChange={setComponentParam}
            size="sm"
          />

          <Typography>Script Parameter</Typography>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography>Input/Output</Typography>

            <Switch
              onChange={() => {
                setSelectedIo(undefined);
                setIoType(ioType === "INPUT" ? "OUTPUT" : "INPUT");
              }}
            />
          </Stack>

          <Select
            options={ioOptions.filter((io) => io.type === ioType)}
            activeOption={selectedIo}
            placeholder={`Select ${ioType.toLowerCase()}...`}
            onChange={setSelectedIo}
            size="sm"
          />
        </Stack>
      </Stack>

      {/* Список уже добавленных связей */}
      <Stack>
        {allBindings.map((b, idx) => (
          <AccordionBinding
            key={idx}
            binding={b}
            onDelete={() => handleRemoveBinding(b.scriptIoId, b.type)}
          />
        ))}
      </Stack>

      {config.actionScope === "SESSION" && onBack && onNext && (
        <Stack
          sx={{
            paddingTop: 2,
            flexDirection: "column",
            // justifyContent: "flex-end",
            justifyContent: "space-around",
            marginTop: "10vh",
          }}
        >
          <Stack
            direction="row"
            spacing={2}
            pt={8}
            sx={{ justifyContent: "flex-end" }}
          >
            <Button
              style={{ flex: 1, backgroundColor: "#727170" }}
              onClick={onBack}
            >
              Back
            </Button>
            {onNext && (
              <Button
                disabled={!canProceed}
                style={{ flex: 1 }}
                onClick={onNext}
              >
                Next
              </Button>
            )}
          </Stack>
        </Stack>
      )}
    </Stack>
  );
};

// Аккордеон только для просмотра с кнопкой удаления
const AccordionBinding: React.FC<{
  binding: Binding;
  onDelete: () => void;
}> = ({ binding, onDelete }) => {
  const [open, setOpen] = useState(false);
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      sx={{ height: "100%" }}
    >
      <Stack
        direction="column"
        justifyContent="space-between"
        sx={{
          backgroundColor: "#313131ff",
          borderRadius: 1.5,
          marginBottom: 1,
          width: "85%",
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          sx={{ cursor: "pointer", padding: 1 }}
          onClick={() => setOpen(!open)}
          //alignItems="center"
        >
          <Typography sx={{ color: "#fff" }}>
            {binding.type} - {binding.scriptIoId.slice(0, 8) + "..."} →{" "}
            {binding.componentParam}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography sx={{ color: "#ffffffff" }}>
              <ShevronDownIcon stroke="white" color="white" />
            </Typography>
          </Stack>
        </Stack>

        <Collapse in={open}>
          <Stack sx={{ padding: 1, color: "#ccc" }}>
            <div>Component Parameter: {binding.componentParam}</div>
            <div>Script IO: {binding.scriptIoId.slice(0, 8) + "..."}</div>
            <div>Type: {binding.type}</div>
          </Stack>
        </Collapse>
      </Stack>
      <IconButton
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        size="small"
        sx={{
          backgroundColor: "#3d3ab8",
          borderRadius: "4px",
          padding: 1,
          marginBottom: 1,
        }}
      >
        <CloseIcon sx={{ color: "#ffffffff" }} />
      </IconButton>
    </Stack>
  );
};
