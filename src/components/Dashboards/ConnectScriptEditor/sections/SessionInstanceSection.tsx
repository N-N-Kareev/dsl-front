import React, { useState } from "react";
import { Stack, Typography } from "@mui/material";
import { Button } from "@/src/components/UI/Button/Button";
import { ConnectScriptConfig } from "../models/types";
import { DataBindingSection } from "./DataBindingSection";
import { ShevronDownIcon } from "@/assets/icons";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";

interface Props {
  widgetDraftId: string;
  config: ConnectScriptConfig;
  updateConfig: (patch: Partial<ConnectScriptConfig>) => void;
  onNext: () => void;
  onBack: () => void;
}

export const SessionInstanceSection: React.FC<Props> = ({
  widgetDraftId,
  config,
  updateConfig,
  onNext,
  onBack,
}) => {
  const [expandedInstance, setExpandedInstance] = useState<string | null>(null);

  const scriptInstances = useSelector((state: State) => state.scriptInstances);

  const toggleExpand = (id: string) => {
    setExpandedInstance(expandedInstance === id ? null : id);
    if (expandedInstance !== id) {
      updateConfig({ scriptInstanceId: id });
    }
  };

  const canProceed =
    Object.keys(config.inputBindings).length > 0 ||
    Object.keys(config.outputBindings).length > 0;

  return (
    <Stack
      sx={{
        height: 800,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Stack
        spacing={2}
        sx={{
          flex: 1,
          overflowY: "auto",
          minHeight: 0,
          scrollbarWidth: "none",
        }}
      >
        {scriptInstances?.content?.map((inst) => (
          <Stack key={inst.id}>
            <div
              style={{
                cursor: "pointer",
                marginBottom: "12px",
                color: "#fff",
                justifyContent: "space-between",
                display: "flex",
              }}
              onClick={() => toggleExpand(inst.id)}
            >
              <Typography
                sx={{
                  color: "#fff",
                  maxWidth: "100%",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {inst.id} - {inst.executionType}
              </Typography>
              <Typography sx={{ color: "#ffffffff" }}>
                <ShevronDownIcon stroke="white" color="white" />
              </Typography>
            </div>

            {expandedInstance === inst.id && (
              <DataBindingSection
                widgetDraftId={widgetDraftId}
                config={config}
                updateConfig={updateConfig}
              />
            )}
          </Stack>
        ))}
      </Stack>

      {/* Статичные кнопки */}
      <Stack
        direction="row"
        spacing={2}
        sx={{ pt: 8, justifyContent: "flex-end" }}
      >
        <Button
          style={{ flex: 1, backgroundColor: "#727170" }}
          onClick={onBack}
        >
          Back
        </Button>

        {onNext && (
          <Button
            style={{ flex: 1, backgroundColor: "#3d3ab8" }}
            onClick={onNext}
            disabled={!canProceed}
          >
            Next
          </Button>
        )}
      </Stack>
    </Stack>
  );
};
