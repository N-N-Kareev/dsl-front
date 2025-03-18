import React, { useState } from "react";
import { Stack, Typography, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Button } from "@/src/components/UI/Button/Button";
import { Select } from "../UIComponents/Select";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";

interface OptionType {
  value: string;
  label: string;
}

const selectOptions: OptionType[] = [
  { value: "option1", label: "Option 1" },
  { value: "option2", label: "Option 2" },
  { value: "option3", label: "Option 3" },
];

interface SetEventProps {
  onClose: () => void;
  onBack: () => void;
}

export const SetEvent: React.FC<SetEventProps> = ({ onClose, onBack }) => {
  const [selectedTrigger, setSelectedTrigger] = useState<
    OptionType | undefined
  >(undefined);
  const [selectedWidget, setSelectedWidget] = useState<OptionType | undefined>(
    undefined,
  );
  const [selectedComponent, setSelectedComponent] = useState<
    OptionType | undefined
  >(undefined);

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
          options={selectOptions}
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
          options={selectOptions}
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
          options={selectOptions}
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
            onClick={() => console.log("NEXT")}
          >
            <TypographyMontserrat400>Next</TypographyMontserrat400>
          </Button>
        </Stack>
      </Stack>
    </Stack>
  );
};
