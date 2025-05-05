import React, { ChangeEvent, useState } from "react";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  TextField,
  Switch,
  FormControlLabel,
  Button,
  Divider,
} from "@mui/material";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import { IOField } from "./IOField/IOField";
import { BlockData, IOItem } from "../types/types";
import {
  BigLightBlueButton,
  TypographyMontserrat400,
} from "@/src/styles/muiStyledGlobal";
import { IconPickerModal } from "../IconPickerModal/IconPickerModal";
import { ScriptBlockDraft } from "@/src/store/counter/scriptBlockDraftSlice";
import { Stack } from "@mui/system";
import { store } from "@/src/store/store";
import { updateBlockContentAction } from "@/src/store/actions/ScriptBlockDraft/updateBlockContentAction";
import { createIODraftAction } from "@/src/store/actions/ScriptBlockDraft/createIODraftAction";
import { updateIODraftAction } from "@/src/store/actions/ScriptBlockDraft/updateIODraftAction";
import { deleteIODraftAction } from "@/src/store/actions/ScriptBlockDraft/deleteIODraftAction";
import { deleteScriptBlockDraftRequest } from "@/src/requests/ScriptBlockDraft/deleteScriptBlockDraftRequest";
import { createBlockDraftAction } from "@/src/store/actions/ScriptBlockDraft/createBlockDraftAction";

interface SettingSidebarProps {
  data: ScriptBlockDraft;
  onUpdate: (updated: ScriptBlockDraft) => void;
  showConfig: boolean;
  onToggleConfig: () => void;
  scriptDraftId: string;
}

export const SettingSidebar: React.FC<SettingSidebarProps> = ({
  data,
  onUpdate,
  showConfig,
  onToggleConfig,
  scriptDraftId,
}) => {
  const [isIconModalOpen, setIsIconModalOpen] = React.useState(false);
  const [title, setTitle] = useState<string>("");
  const [subtitle, setSubtitle] = useState<string>("");
  const [text, setText] = useState<string>("");

  const inputs = data.io.filter((el) => el.type === "INPUT");
  const outputs = data.io.filter((el) => el.type === "OUTPUT");

  const updateIO = (updatedIO: IOItem[]) => {
    // onUpdate({ ...data, io: updatedIO });
  };

  const addIO = (type: "INPUT" | "OUTPUT") => {
    // const newIO: IOItem = {
    //   id: crypto.randomUUID(),
    //   index: data.io.length,
    //   type,
    //   color: "#3b82f6",
    //   label: `${type}_${data.io.length + 1}`,
    //   fileVersion: "1.0.0",
    // };
    // updateIO([...data.io, newIO]);

    store.dispatch(createIODraftAction(data.draftId, 1, "#3b82f6", "", type));
  };

  const removeIO = (id: string) => {
    // updateIO(data.io.filter((el) => el.id !== id));
    store.dispatch(deleteIODraftAction(data.draftId, id));
  };

  const handleColorChange = (
    id: string,
    index: number,
    color: string,
    label: string,
  ) => {
    // updateIO(data.io.map((el) => (el.id === id ? { ...el, color } : el)));
    store.dispatch(updateIODraftAction(data.draftId, id, index, color, label));
  };

  const handleChange = (field: keyof BlockData, value: any) => {
    onUpdate({ ...data, [field]: value });
  };

  const handleChangeType = async (value: string) => {
    await deleteScriptBlockDraftRequest(data.draftId);
    store.dispatch(createBlockDraftAction(scriptDraftId, value));
  };

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleSubtitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSubtitle(e.target.value);
  };
  const handleTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const handleLabelChange = (
    id: string,
    index: number,
    color: string,
    newLabel: string,
  ) => {
    // updateIO();
    // data.io.map((el) => (el.id === id ? { ...el, label: newLabel } : el)),
    store.dispatch(
      updateIODraftAction(data.draftId, id, index, color, newLabel),
    );
  };

  const handleSave = () => {
    store.dispatch(
      updateBlockContentAction(data.draftId, title, subtitle, text, data.type),
    );
  };

  return (
    <Box
      sx={{
        height: "100%",
        bgcolor: "#10161C80",
        p: 2,
        overflowY: "auto",
        borderRadius: 0,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        color: "#fff",
      }}
    >
      <TypographyMontserrat400 textAlign="center">
        Flowchart
      </TypographyMontserrat400>

      <Typography fontSize={14} fontWeight={600}>
        Type
      </Typography>
      <Select
        fullWidth
        value={data.type}
        // onChange={(e) => handleChange("type", e.target.value)}
        onChange={(e) => handleChangeType(e.target.value)}
        sx={{
          height: 36,
          fontSize: 14,
          bgcolor: "#ffffff1a",
          color: "#fff",
          "& .MuiSelect-select": { paddingY: "8px" },
          "& .MuiOutlinedInput-notchedOutline": { borderColor: "#ffffff1a" },
        }}
        MenuProps={{
          PaperProps: {
            sx: {
              bgcolor: "#10161C",
              "& .MuiMenuItem-root": {
                color: "#fff",
              },
            },
          },
        }}
      >
        <MenuItem value="INPUT">Input</MenuItem>
        <MenuItem value="TWIN">Twin</MenuItem>
        <MenuItem value="RHOMBUS">Rhombus</MenuItem>
      </Select>

      <Typography fontSize={14} fontWeight={600}>
        Header Styling
      </Typography>

      <Box>
        <Typography fontSize={12} mb={0.5}>
          Header Text
        </Typography>
        <TextField
          value={data.content?.title}
          // onChange={(e) => handleChange("title", e.target.value)}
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
          value={data.content?.subTitle}
          // onChange={(e) =>
          //   handleChange("content", {
          //     ...(data.content || {}),
          //     subHeader: e.target.value,
          //   })
          // }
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
          value={data.content?.text}
          // onChange={(e) => handleChange("description", e.target.value)}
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
        control={
          <Switch
            checked={(data.content as any)?.showScript || false}
            onChange={(e) =>
              handleChange("content", {
                ...(data.content || {}),
                showScript: e.target.checked,
              })
            }
          />
        }
        label="Show Script"
      />

      <FormControlLabel
        control={
          <Switch
            // checked={(data.content as any)?.showConfig || false}
            // onChange={(e) =>
            //   handleChange("content", {
            //     ...(data.content || {}),
            //     showConfig: e.target.checked,
            //   })
            // }
            checked={showConfig}
            onChange={onToggleConfig}
          />
        }
        label="Show Config"
      />
      <Stack direction="row" justifyContent="end">
        <BigLightBlueButton onClick={handleSave}>Save</BigLightBlueButton>
      </Stack>

      <Divider sx={{ borderColor: "#ffffff22" }} />

      {/* INPUTS */}
      <Typography fontSize={14} fontWeight={600}>
        Number of Inputs
      </Typography>
      {inputs.map((input, index) => (
        <IOField
          key={input.draftId}
          id={input.draftId}
          label={input.label}
          color={input.color}
          index={input.index}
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

      {/* OUTPUTS */}
      <Typography fontSize={14} fontWeight={600} mt={2}>
        Number of Outputs
      </Typography>
      {outputs.map((output, index) => (
        <IOField
          key={output.draftId}
          id={output.draftId}
          label={output.label}
          color={output.color}
          index={output.index}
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

      <Divider sx={{ borderColor: "#ffffff22" }} />

      <Typography fontSize={14} fontWeight={600}>
        Block Icon
      </Typography>
      <Button
        fullWidth
        variant="outlined"
        startIcon={<InsertDriveFileIcon />}
        onClick={() => setIsIconModalOpen(true)}
        sx={{
          bgcolor: "#4170FF33",
          border: "1px dotted #4170FF",
          color: "#fff",
          borderRadius: 1,
          borderColor: "#4170FF",
          textTransform: "none",
          "&:hover": {
            bgcolor: "#4170FF44",
          },
          marginBottom: 10,
        }}
      >
        Choose Icon
      </Button>
      <IconPickerModal
        open={isIconModalOpen}
        // selectedId={data.icon}
        selectedId="📦"
        onClose={() => setIsIconModalOpen(false)}
        onSelect={(iconId) => handleChange("icon", iconId)}
      />
    </Box>
  );
};
