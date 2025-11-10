import {
  BigLightBlueButton,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import {
  Button,
  Divider,
  FormControlLabel,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { Box, Stack } from "@mui/system";
import React, { ChangeEvent } from "react";
import { IOField } from "../IOField/IOField";
import { InputOrOutput } from "@/src/store/counter/scriptBlockDraftSlice";

const InputInterface = ({
  title,
  subtitle,
  text,
  inputs,
  handleSave,
  handleTextChange,
  handleTitleChange,
  handleSubtitleChange,
  handleColorChange,
  removeIO,
  addIO,
  handleLabelChange,
  outputs,
  showScript,
  showConfig,
  handleShowConfig,
  handleShowScript,
}: {
  title: string;
  subtitle: string;
  text: string;
  handleSave: () => void;
  handleTitleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubtitleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleTextChange: (e: ChangeEvent<HTMLInputElement>) => void;
  inputs: InputOrOutput[];
  handleColorChange: (
    id: string,
    index: number,
    color: string,
    label: string,
  ) => void;
  removeIO: (id: string) => void;
  addIO: (type: "INPUT" | "OUTPUT") => void;
  handleLabelChange: (
    id: string,
    index: number,
    color: string,
    newLabel: string,
    icon?: string,
  ) => void;
  outputs: InputOrOutput[];
  showScript: boolean;
  showConfig: boolean;
  handleShowConfig: (e: ChangeEvent<HTMLInputElement>) => void;
  handleShowScript: (e: ChangeEvent<HTMLInputElement>) => void;
}) => {
  console.log("ouputs", outputs);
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
      <TypographyMontserrat600 fontSize={14}>
        Header Styling
      </TypographyMontserrat600>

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

      <Divider sx={{ borderColor: "#ffffff22" }} />
      <Typography fontSize={14} fontWeight={600}>
        Number of Inputs
      </Typography>
      {inputs
        .sort((a, b) => a.index - b.index)
        .map((input, index) => (
          <IOField
            key={input.draftId}
            id={input.draftId}
            label={input.label}
            color={input.color}
            index={input.index}
            icon={input.icon}
            isLast={index === inputs.length - 1}
            onColorChange={(id, index, color, label) =>
              handleColorChange(id, index, color, label)
            }
            onRemove={(id) => removeIO(id)}
            onAdd={() => addIO("INPUT")}
            onLabelChange={handleLabelChange}
          />
        ))}
      {inputs.length === 0 && (
        <Button
          fullWidth
          variant="outlined"
          color="error"
          onClick={() => addIO("INPUT")}
          sx={{
            mt: 1,
            bgcolor: "#F44336",
            color: "#fff",
            "&:hover": {
              bgcolor: "#D32F2F",
            },
          }}
        >
          ✖ Add First Input
        </Button>
      )}
      <Typography fontSize={14} fontWeight={600} mt={2}>
        Number of Outputs
      </Typography>
      {outputs
        .sort((a, b) => a.index - b.index)
        .map((output, index) => (
          <IOField
            key={output.draftId}
            id={output.draftId}
            label={output.label}
            color={output.color}
            index={output.index}
            icon={output.icon}
            isLast={index === outputs.length - 1}
            onColorChange={(id, index, color, label) =>
              handleColorChange(id, index, color, label)
            }
            onRemove={(id) => removeIO(id)}
            onAdd={() => addIO("OUTPUT")}
            onLabelChange={handleLabelChange}
          />
        ))}
      {outputs.length === 0 && (
        <Button
          fullWidth
          variant="outlined"
          color="error"
          onClick={() => addIO("OUTPUT")}
          sx={{
            mt: 1,
            bgcolor: "#F44336",
            color: "#fff",
            "&:hover": {
              bgcolor: "#D32F2F",
            },
          }}
        >
          ✖ Add First Output
        </Button>
      )}
    </Box>
  );
};

export default InputInterface;
