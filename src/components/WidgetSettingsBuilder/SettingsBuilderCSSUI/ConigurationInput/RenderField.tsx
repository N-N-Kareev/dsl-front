"use client";
import React, { useState } from "react";
import { TextField, Box, Stack } from "@mui/material";
import { ComponentType } from "@/src/components/WidgetConfigurationComponents/config/componentTypes";
import MuiCheckboxButton from "@/src/components/Dashboards/Sidebar/components/Settings/Sections/CssSection2";

function safelyParseJSON(value: string, fallback: any) {
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export const RenderField: React.FC<{
  type: ComponentType;
  keyProp: string;
  value: any;
  onChange: (key: string, value: any, elem?: any | null) => void;
  elem?: any | null;
  inline?: boolean;
}> = ({ keyProp, value, onChange, elem }) => {
  const [localValue, setLocalValue] = useState(value);

  const customInputStyle = {
    input: { color: "#FFFFFF" },
    label: { color: "rgba(255, 255, 255, 0.7)" },
    "& .MuiOutlinedInput-root": {
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      "&:hover": {
        backgroundColor: "rgba(255, 255, 255, 0.15)",
        "& fieldset": { borderColor: "rgba(65, 112, 255, 1)" },
      },
      "&.Mui-focused": {
        backgroundColor: "rgba(255, 255, 255, 0.15)",
        "& fieldset": { borderColor: "rgba(65, 112, 255, 1)" },
      },
      "& fieldset": { borderColor: "rgba(255, 255, 255, 0.3)" },
    },
  };

  if (!elem) return null;

  const commit = (val: any) => {
    setLocalValue(val);
    onChange(keyProp, val, elem);
  };

  const elemType = elem.type;

  console.log("elemType", elemType);

  const commonSx = {
    width: "100%",
    input: { color: "white" },
    backgroundColor: "rgba(50,50,50,1)",
  };

  // ЗАМЕНА SELECT на TextField
  if (elemType === "SELECT" || elemType === "SELECT_MENU") {
    return (
      <TextField
        fullWidth
        size="small"
        value={localValue ?? ""}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={() => commit(localValue ?? "")}
        sx={customInputStyle}
      />
    );
  }

  // CHECKBOX / TOGGLE
  if (elemType === "CHECKBOX" || elemType === "TOGGLE") {
    return (
      <MuiCheckboxButton
        checked={!!localValue}
        onChange={(checked) => commit(checked)}
      />
    );
  }

  // TEXT-like
  if (
    elemType === "TEXT" ||
    elemType === "PHONE" ||
    elemType === "EMAIL" ||
    elemType === "PASSWORD" ||
    elemType === "REDACTOR" ||
    elemType === "LOGIN" ||
    elemType === "LABEL" ||
    elemType === "LINES"
  ) {
    const multiline = elemType === "LINES" || elemType === "REDACTOR";
    return (
      <TextField
        fullWidth
        size="small"
        value={localValue ?? ""}
        multiline={multiline}
        minRows={multiline ? 3 : 1}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={() => commit(localValue ?? "")}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !multiline) commit(localValue ?? "");
        }}
        sx={customInputStyle}
      />
    );
  }

  // NUMBER / COUNTER / PROGRESS / RANGE
  if (
    elemType === "NUMBER" ||
    elemType === "COUNTER" ||
    elemType === "PROGRESS" ||
    elemType === "RANGE"
  ) {
    const min = elem.metadata?.min ?? 0;
    const max = elem.metadata?.max ?? 100;
    const step = elem.metadata?.step ?? 1;
    return (
      <TextField
        type="number"
        fullWidth
        size="small"
        value={localValue ?? value ?? min}
        onChange={(e) => setLocalValue(Number(e.target.value))}
        onBlur={() => commit(Number(localValue ?? value ?? min))}
        InputProps={{ inputProps: { min, max, step } }}
        sx={customInputStyle}
      />
    );
  }

  // COLOR
  if (elemType === "COLOR") {
    return (
      <TextField
        type="color"
        fullWidth
        size="small"
        value={localValue ?? "#000000"}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={() => commit(localValue ?? "#000000")}
        InputLabelProps={{ shrink: true }}
        sx={customInputStyle}
      />
    );
  }

  // LINK
  if (elemType === "LINK") {
    const linkVal = localValue ?? value ?? { name: "", value: "" };
    return (
      <Stack direction="row" gap="6px" marginLeft="15px">
        <TextField
          fullWidth
          size="small"
          value={linkVal.name}
          onChange={(e) => setLocalValue({ ...linkVal, name: e.target.value })}
          onBlur={() => commit(localValue ?? linkVal)}
          sx={customInputStyle}
        />
        <TextField
          fullWidth
          size="small"
          value={linkVal.value}
          onChange={(e) => setLocalValue({ ...linkVal, value: e.target.value })}
          onBlur={() => commit(localValue ?? linkVal)}
          sx={customInputStyle}
        />
      </Stack>
    );
  }

  // FILE / CIRCLE_IMAGE / ICON / VIEW_DOC
  if (
    elemType === "FILE" ||
    elemType === "CIRCLE_IMAGE" ||
    elemType === "ICON" ||
    elemType === "VIEW_DOC"
  ) {
    return (
      <Stack direction="column" gap="6px" width="100%">
        <label
          htmlFor={`file-input-${keyProp}`}
          style={{
            display: "inline-block",
            padding: "8px 12px",
            borderRadius: "6px",
            backgroundColor: "rgba(65,112,255,1)",
            color: "#fff",
            fontSize: "14px",
            fontWeight: 500,
            cursor: "pointer",
            textAlign: "center",
            width: "100%",
          }}
        >
          {localValue?.name || "Выбрать файл"}
        </label>

        <input
          id={`file-input-${keyProp}`}
          type="file"
          style={{ display: "none" }}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            const target = e.target as HTMLInputElement;
            const file = target.files?.[0] ?? null;
            commit(file);
          }}
        />
      </Stack>
    );
  }

  return null;
};
