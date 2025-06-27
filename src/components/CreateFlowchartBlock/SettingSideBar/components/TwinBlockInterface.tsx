import { ScriptBlockDraft } from "@/src/store/counter/scriptBlockDraftSlice";
import { BigLightBlueButton } from "@/src/styles/muiStyledGlobal";
import { TextField, Typography } from "@mui/material";
import { Box, Stack } from "@mui/system";
import React, { ChangeEvent } from "react";

const TwinBlockInterface = ({
  title,
  subtitle,
  text,
  handleSave,
  handleTextChange,
  handleTitleChange,
  handleSubtitleChange,
}: {
  title: string;
  subtitle: string;
  text: string;
  handleSave: () => void;
  handleTextChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleTitleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubtitleChange: (e: ChangeEvent<HTMLInputElement>) => void;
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
      <Box>
        <Typography fontSize={12} mb={0.5}>
          Header Text
        </Typography>
        <TextField
          value={title}
          onChange={handleTitleChange}
          fullWidth
          size="small"
          sx={{
            bgcolor: "#FFFFFF1A",
            input: { color: "#fff" },
            borderRadius: 1,
          }}
        />
      </Box>
      <Box>
        <Typography fontSize={12} mb={0.5}>
          Sub-header Text
        </Typography>
        <TextField
          value={subtitle}
          onChange={handleSubtitleChange}
          fullWidth
          size="small"
          sx={{
            bgcolor: "#FFFFFF1A",
            input: { color: "#fff" },
            borderRadius: 1,
          }}
        />
      </Box>
      <Box>
        <Typography fontSize={12} mb={0.5}>
          Description
        </Typography>
        <TextField
          value={text}
          onChange={handleTextChange}
          fullWidth
          multiline
          rows={3}
          sx={{
            bgcolor: "#FFFFFF1A",
            textarea: { color: "#fff" },
            borderRadius: 1,
          }}
        />
      </Box>
      <Stack direction="row" justifyContent="end">
        <BigLightBlueButton onClick={handleSave}>Save</BigLightBlueButton>
      </Stack>
    </Box>
  );
};

export default TwinBlockInterface;
