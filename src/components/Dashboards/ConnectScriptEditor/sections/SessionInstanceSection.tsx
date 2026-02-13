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
      // Сохраняем выбранный инстанс сразу
      updateConfig({ scriptInstanceId: id });
    }
  };

  return (
    <Stack spacing={2}>
      Session Instance Section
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
              {inst.id} - {inst.executionType}{" "}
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
              //onNext={onNext}
              //onBack={onBack}
            />
          )}
        </Stack>
      ))}
      <Stack direction="row" spacing={2} mt={2}>
        <Button style={{ flex: 1 }} onClick={onBack}>
          Back
        </Button>
        {onNext && (
          <Button style={{ flex: 1 }} onClick={onNext}>
            Next
          </Button>
        )}
      </Stack>
    </Stack>
  );
};
