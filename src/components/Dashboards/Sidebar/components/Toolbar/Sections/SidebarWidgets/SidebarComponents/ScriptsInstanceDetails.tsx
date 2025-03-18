import React, { useState } from "react";
import { Stack, IconButton, Typography } from "@mui/material";
import { Button } from "@/src/components/UI/Button/Button";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CloseIcon from "@mui/icons-material/Close";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { OptionType, Select } from "../UIComponents/Select";
import { SetEvent } from "./ScriptEvent";

interface Instance {
  id: string;
  name: string;
  description: string;
  parametersInputs: OptionType[];
  parametersOutputs: OptionType[];
}

const mockInstances: Instance[] = [
  {
    id: "1",
    name: "Instance A",
    description: "Description for Instance A",
    parametersInputs: [
      { value: "input1", label: "Input 1" },
      { value: "input2", label: "Input 2" },
    ],
    parametersOutputs: [
      { value: "output1", label: "Output 1" },
      { value: "output2", label: "Output 2" },
    ],
  },
  {
    id: "2",
    name: "Instance B",
    description: "Description for Instance B",
    parametersInputs: [
      { value: "input3", label: "Input 3" },
      { value: "input4", label: "Input 4" },
    ],
    parametersOutputs: [
      { value: "output3", label: "Output 3" },
      { value: "output4", label: "Output 4" },
    ],
  },
  {
    id: "3",
    name: "Instance C",
    description: "Description for Instance C",
    parametersInputs: [
      { value: "input5", label: "Input 5" },
      { value: "input6", label: "Input 6" },
    ],
    parametersOutputs: [
      { value: "output5", label: "Output 5" },
      { value: "output6", label: "Output 6" },
    ],
  },
];

interface ScriptInstanceDetailsProps {
  onClose: () => void;
  onBack: () => void;
}

export const ScriptInstanceDetails: React.FC<ScriptInstanceDetailsProps> = ({
  onClose,
  onBack,
}) => {
  const [expandedInstance, setExpandedInstance] = useState<string | null>(null);
  const [selectedInput, setSelectedInput] = useState<OptionType | undefined>(
    undefined,
  );
  const [selectedOutput, setSelectedOutput] = useState<OptionType | undefined>(
    undefined,
  );

  const [isEventOpen, setEventOpen] = useState(false);

  const toggleExpand = (id: string) => {
    setExpandedInstance(expandedInstance === id ? null : id);
  };

  return (
    <Stack
      sx={{
        position: "absolute",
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
      {/* Заголовок */}
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <TypographyMontserrat400 sx={{ fontSize: "15px" }}>
          Scripts
        </TypographyMontserrat400>
        <IconButton onClick={onClose} sx={{ color: "#ffffff" }}>
          <CloseIcon />
        </IconButton>
      </Stack>

      {/* Контент (инстансы) */}
      <Stack
        sx={{
          flex: 1,
          overflowY: "auto",
          marginTop: 2,
          flexDirection: "column",
        }}
      >
        <Stack>
          {mockInstances.map((instance) => (
            <Stack key={instance.id} sx={{ paddingY: 1 }}>
              <Stack
                direction="row"
                alignItems="center"
                justifyContent={"space-between"}
              >
                <Typography
                  sx={{ fontSize: "16px", color: "#FFFFFF", cursor: "pointer" }}
                  onClick={() =>
                    console.log("Open instance details", instance.id)
                  }
                >
                  {instance.name}
                </Typography>
                <IconButton
                  onClick={() => toggleExpand(instance.id)}
                  sx={{ color: "#ffffff" }}
                >
                  {expandedInstance === instance.id ? (
                    <ExpandLessIcon />
                  ) : (
                    <ExpandMoreIcon />
                  )}
                </IconButton>
              </Stack>

              {expandedInstance === instance.id && (
                <Stack
                  sx={{
                    backgroundColor: "#2F3033",
                    padding: 2,
                    borderRadius: "8px",
                    marginTop: 1,
                  }}
                >
                  <Typography
                    sx={{ fontSize: "14px", color: "#cccccc", marginBottom: 2 }}
                  >
                    Choice Parameters Inputs
                  </Typography>
                  <Select
                    options={instance.parametersInputs}
                    activeOption={selectedInput}
                    onChange={(option) => setSelectedInput(option)}
                    placeholder="Select input..."
                  />

                  <Typography
                    sx={{
                      fontSize: "14px",
                      color: "#cccccc",
                      marginTop: 2,
                      marginBottom: 2,
                    }}
                  >
                    Choice Parameters Outputs
                  </Typography>
                  <Select
                    options={instance.parametersOutputs}
                    activeOption={selectedOutput}
                    onChange={(option) => setSelectedOutput(option)}
                    placeholder="Select output..."
                  />

                  <Stack direction="row" justifyContent="flex-end">
                    <Button
                      style={{
                        backgroundColor: "#3D8BFF",
                        marginTop: "4vh",
                        width: "50%",
                      }}
                    >
                      <TypographyMontserrat400>Connect</TypographyMontserrat400>
                    </Button>
                  </Stack>
                </Stack>
              )}
            </Stack>
          ))}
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
              onClick={() => setEventOpen(true)}
            >
              <TypographyMontserrat400>Next</TypographyMontserrat400>
            </Button>
          </Stack>
        </Stack>
      </Stack>
      {isEventOpen && (
        <SetEvent
          onClose={() => onClose()}
          onBack={() => setEventOpen(false)}
        />
      )}
    </Stack>
  );
};
