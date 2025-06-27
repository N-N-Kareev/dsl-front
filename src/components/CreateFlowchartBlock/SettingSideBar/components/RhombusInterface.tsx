import { FormControlLabel, Switch } from "@mui/material";
import { Box, Stack } from "@mui/system";
import React, { ChangeEvent } from "react";
import { ScriptBlockDraft } from "@/src/store/counter/scriptBlockDraftSlice";
import { BigLightBlueButton } from "@/src/styles/muiStyledGlobal";

const RhombusInterface = ({
  handleSave,
  showScript,
  showConfig,
  handleShowConfig,
  handleShowScript,
}: {
  handleSave: () => void;
  showScript: boolean;
  showConfig: boolean;
  handleShowConfig: (e: ChangeEvent<HTMLInputElement>) => void;
  handleShowScript: (e: ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <Box
      sx={{
        borderRadius: 0,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        color: "#fff",
      }}
    >
      <FormControlLabel
        control={<Switch checked={showScript} onChange={handleShowScript} />}
        label="Show Script"
      />

      <FormControlLabel
        control={<Switch checked={showConfig} onChange={handleShowConfig} />}
        label="Show Config"
      />
      <Stack direction="row" justifyContent="end">
        <BigLightBlueButton onClick={handleSave}>Save</BigLightBlueButton>
      </Stack>
    </Box>
  );
};

export default RhombusInterface;
