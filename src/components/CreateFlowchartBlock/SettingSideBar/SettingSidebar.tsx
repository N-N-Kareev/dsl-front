import React, { ChangeEvent, useState } from "react";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  Button,
  Divider,
} from "@mui/material";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import { BlockData, IOItem } from "../types/types";
import { TypographyMontserrat400 } from "@/src/styles/muiStyledGlobal";
import { IconPickerModal } from "../IconPickerModal/IconPickerModal";
import { ScriptBlockDraft } from "@/src/store/counter/scriptBlockDraftSlice";
import { store } from "@/src/store/store";
import { updateBlockContentAction } from "@/src/store/actions/ScriptBlockDraft/updateBlockContentAction";
import { createIODraftAction } from "@/src/store/actions/ScriptBlockDraft/createIODraftAction";
import { updateIODraftAction } from "@/src/store/actions/ScriptBlockDraft/updateIODraftAction";
import { deleteIODraftAction } from "@/src/store/actions/ScriptBlockDraft/deleteIODraftAction";
import { deleteScriptBlockDraftRequest } from "@/src/requests/ScriptBlockDraft/deleteScriptBlockDraftRequest";
import { createBlockDraftAction } from "@/src/store/actions/ScriptBlockDraft/createBlockDraftAction";
import InputInterface from "./components/InputInterface";
import TwinBlockInterface from "./components/TwinBlockInterface";
import RhombusInterface from "./components/RhombusInterface";
import { set } from "lodash";

interface SettingSidebarProps {
  data: ScriptBlockDraft;
  onUpdate: (updated: ScriptBlockDraft) => void;
  scriptDraftId: string;
}

export const SettingSidebar: React.FC<SettingSidebarProps> = ({
  data,
  onUpdate,
  scriptDraftId,
}) => {
  const [isIconModalOpen, setIsIconModalOpen] = React.useState(false);
  const [title, setTitle] = useState<string>(data.content?.title ?? "");
  const [subtitle, setSubtitle] = useState<string>(
    data.content?.subTitle ?? "",
  );
  const [icon, setIcon] = useState<string>(data.content?.icon || "📦");
  const [text, setText] = useState<string>(data.content?.text ?? "");
  const [showConfig, setShowConfig] = useState<boolean>(
    data.content?.configuration ?? false,
  );
  const [showScript, setShowScript] = useState<boolean>(
    data.content?.script ?? false,
  );

  const inputs = data.io.filter((el) => el.type === "INPUT");
  const outputs = data.io.filter((el) => el.type === "OUTPUT");

  const addIO = (type: "INPUT" | "OUTPUT") => {
    store.dispatch(createIODraftAction(data.draftId, 1, "#3b82f6", "", type));
  };

  const removeIO = (id: string) => {
    store.dispatch(deleteIODraftAction(data.draftId, id));
  };

  const handleColorChange = (
    id: string,
    index: number,
    color: string,
    label: string,
    icon?: string,
  ) => {
    store.dispatch(
      updateIODraftAction(data.draftId, id, index, color, label, icon),
    );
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

  const handleShowConfig = (e: ChangeEvent<HTMLInputElement>) => {
    setShowConfig(e.target.checked);
  };

  const handleShowScript = (e: ChangeEvent<HTMLInputElement>) => {
    setShowScript(e.target.checked);
  };

  const handleLabelChange = (
    id: string,
    index: number,
    color: string,
    newLabel: string,
    icon?: string,
  ) => {
    store.dispatch(
      updateIODraftAction(data.draftId, id, index, color, newLabel, icon),
    );
  };

  const handleSave = () => {
    store.dispatch(
      updateBlockContentAction(
        data.draftId,
        title,
        subtitle,
        text,
        data.type,
        showConfig,
        showScript,
        icon,
      ),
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
        onChange={(e) => handleChangeType(e.target.value)}
        sx={{
          height: 36,
          fontSize: 14,
          bgcolor: "#140a0a1a",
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

      {data.type === "INPUT" && (
        <InputInterface
          title={title}
          subtitle={subtitle}
          text={text}
          handleSave={handleSave}
          handleTitleChange={handleTitleChange}
          handleSubtitleChange={handleSubtitleChange}
          handleTextChange={handleTextChange}
          showScript={showScript}
          showConfig={showConfig}
          handleShowConfig={handleShowConfig}
          handleShowScript={handleShowScript}
          handleColorChange={handleColorChange}
          removeIO={removeIO}
          addIO={addIO}
          handleLabelChange={handleLabelChange}
          inputs={inputs}
          outputs={outputs}
        />
      )}
      {data.type === "TWIN" && (
        <TwinBlockInterface
          title={title}
          subtitle={subtitle}
          text={text}
          handleSave={handleSave}
          handleTextChange={handleTextChange}
          handleTitleChange={handleTitleChange}
          handleSubtitleChange={handleSubtitleChange}
        />
      )}
      {data.type === "RHOMBUS" && (
        <RhombusInterface
          handleSave={handleSave}
          showScript={showScript}
          showConfig={showConfig}
          handleShowConfig={handleShowConfig}
          handleShowScript={handleShowScript}
        />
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
        selectedId={data.content?.icon || "📦"}
        onClose={() => setIsIconModalOpen(false)}
        onSelect={(iconId) => {
          setIcon(iconId);
        }}
      />
    </Box>
  );
};
