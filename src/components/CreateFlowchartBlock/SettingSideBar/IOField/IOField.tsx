"use client";

import React from "react";
import { Box, IconButton, TextField, Select, MenuItem } from "@mui/material";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { maxHeight } from "@mui/system";
import { GridIcon } from "@/public/icons/Grid.icon";

interface IOFieldProps {
  id: string;
  label: string;
  color: string;
  isLast: boolean;
  index: number;
  onColorChange: (
    id: string,
    index: number,
    color: string,
    label: string,
  ) => void;
  onRemove: (id: string) => void;
  onAdd: () => void;
  onLabelChange: (
    id: string,
    index: number,
    color: string,
    newLabel: string,
  ) => void;
}

const colorOptions = [
  "#3b82f6",
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#000000",
  "#14b8a6",
  "#e11d48",
  "#fa000e",
  "#facc15",
  "#6366f1",
  "#4ade80",
  "#f97316",
];

export const IOField: React.FC<IOFieldProps> = ({
  id,
  label,
  color,
  isLast,
  index,
  onColorChange,
  onRemove,
  onAdd,
  onLabelChange,
}) => {
  return (
    <Box display="flex" alignItems="center" gap={1} mb={1}>
      {/* File Icon Button */}
      <IconButton
        size="small"
        sx={{
          bgcolor: "#4170FF33",
          color: "#fff",
          width: 32,
          height: 32,
          borderRadius: 1,
          padding: 0,
        }}
      >
        <GridIcon fontSize="small" />
      </IconButton>

      {/* TextField for Label */}
      <TextField
        size="small"
        value={label}
        variant="outlined"
        onChange={(e) => onLabelChange(id, index, color, e.target.value)} // Добавляем обработчик
        sx={{
          flex: 1,
          bgcolor: "#FFFFFF1A",
          height: 32,
          borderRadius: 1,
          "& .MuiOutlinedInput-root": {
            height: 32,
            borderRadius: 1,
            padding: "0 8px",
            "& input": {
              padding: "0px 0px",
              height: "100%",
              color: "#fff",
              lineHeight: 1.2,
              fontSize: "0.875rem",
            },
          },
        }}
      />
      {/* Color Selection */}
      <Select
        value={color}
        onChange={(e) => onColorChange(id, index, e.target.value, label)}
        size="small"
        sx={{
          width: 32,
          height: 32,
          bgcolor: color,
          color: "#fff",
          ".MuiSelect-select": {
            padding: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          },
          borderRadius: 1,
        }}
        renderValue={() => (
          <Box
            sx={{ width: 24, height: 24, bgcolor: color, borderRadius: 0.5 }}
          />
        )}
        MenuProps={{
          PaperProps: {
            sx: {
              bgcolor: "#10161C",
              p: 1,
              "& .MuiList-root": {
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 1,
              },
            },
          },
        }}
      >
        {colorOptions.map((c) => (
          <MenuItem
            key={c}
            value={c}
            sx={{
              minWidth: 32,
              height: 32,
              p: 0,
              borderRadius: 1,
              justifyContent: "center",
              backgroundColor: c,
              "&.Mui-selected": {
                outline: "2px solid #fff",
              },
              "&:hover": {
                opacity: 0.8,
              },
            }}
          />
        ))}
      </Select>

      {/* Remove Button */}
      <IconButton
        size="small"
        onClick={() => onRemove(id)}
        sx={{
          bgcolor: "#3D3AB8",
          color: "#fff",
          width: 32,
          height: 32,
          borderRadius: 1,
          "&:hover": { bgcolor: "#2c2aa6" },
        }}
      >
        <DeleteIcon fontSize="small" />
      </IconButton>

      {/* Add Button */}
      {isLast && (
        <IconButton
          size="small"
          onClick={onAdd}
          sx={{
            bgcolor: "#4170FF",
            color: "#fff",
            width: 32,
            height: 32,
            borderRadius: 1,
            "&:hover": { bgcolor: "#335de0" },
          }}
        >
          <AddIcon fontSize="small" />
        </IconButton>
      )}
    </Box>
  );
};
