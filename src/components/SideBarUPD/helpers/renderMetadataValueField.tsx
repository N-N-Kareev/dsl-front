"use client";
import React, { useState } from "react";
import { ComponentType } from "../../ScriptWizard/config/componentTypes";
import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import { Checkbox, FormControlLabel, Box } from "@mui/material";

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
}> = ({ type, keyProp, value, onChange, elem, inline }) => {
  const [localValue, setLocalValue] = useState(value);

  console.log("Rendering field:", { type, keyProp, value, localValue });

  //
  // BOOLEAN
  //
  if (typeof value === "boolean") {
    return (
      <FormControlLabel
        control={
          <Checkbox
            checked={!!localValue}
            onChange={(e) => {
              setLocalValue(e.target.checked);
              onChange(keyProp, e.target.checked, elem);
            }}
            sx={{
              color: "#D3D6E7",
              "&.Mui-checked": { color: "#4170FF" },
            }}
          />
        }
        label={inline ? "" : keyProp}
      />
    );
  }

  //
  // NUMBER
  //
  if (typeof value === "number") {
    return (
      <TextFieldConfCustom
        type="number"
        label={inline ? undefined : keyProp}
        value={localValue}
        onChange={(e) => setLocalValue(Number(e.target.value))}
        onBlur={() => onChange(keyProp, Number(localValue), elem)}
        InputLabelProps={{
          shrink: false,
          style: { height: "34px" },
        }}
        variant="outlined"
        inputProps={{
          style: { height: "34px", padding: "0 14px" },
        }}
        sx={{ width: "300px", height: "34px" }}
      />
    );
  }

  //
  // ARRAY OF OBJECTS
  //
  if (Array.isArray(value) && value.every((v) => typeof v === "object")) {
    return (
      <Box
        sx={{ display: "flex", flexDirection: "column", gap: 2, width: 300 }}
      >
        {localValue.map((item: any, idx: number) => (
          <Box
            key={idx}
            sx={{
              p: 2,
              borderRadius: 1,
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.2)",
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            {Object.entries(item).map(([fieldKey, fieldVal]) => (
              <TextFieldConfCustom
                key={fieldKey}
                label={inline ? undefined : fieldKey}
                value={
                  typeof fieldVal === "object"
                    ? JSON.stringify(fieldVal)
                    : (fieldVal ?? "")
                }
                onChange={(e) => {
                  const newVal = e.target.value;

                  const parsed =
                    typeof fieldVal === "object"
                      ? safelyParseJSON(newVal, fieldVal)
                      : newVal;

                  const updated = [...localValue];
                  updated[idx] = { ...updated[idx], [fieldKey]: parsed };
                  setLocalValue(updated);
                }}
                onBlur={() => onChange(keyProp, localValue, elem)}
                InputLabelProps={{
                  shrink: false,
                  style: { height: "34px" },
                }}
                variant="outlined"
                inputProps={{
                  style: { height: "34px", padding: "0 14px" },
                }}
                sx={{ width: "300px", height: "34px" }}
              />
            ))}
          </Box>
        ))}
      </Box>
    );
  }

  //
  // SIMPLE ARRAY OF STRINGS
  //
  if (Array.isArray(value)) {
    return (
      <TextFieldConfCustom
        // multiline
        // minRows={2}
        label={inline ? undefined : keyProp}
        value={localValue.join(", ")}
        onChange={(e) =>
          setLocalValue(e.target.value.split(",").map((v) => v.trim()))
        }
        onBlur={() => onChange(keyProp, localValue, elem)}
        InputLabelProps={{
          shrink: false,
          style: { height: "34px" },
        }}
        variant="outlined"
        inputProps={{
          style: { height: "34px", padding: "0 14px" },
        }}
        sx={{ width: "300px", height: "34px" }}
      />
    );
  }

  //
  // DEFAULT: STRING
  //
  return (
    <TextFieldConfCustom
      label={inline ? undefined : keyProp}
      value={String(localValue ?? "")}
      onChange={(e) => setLocalValue(e.target.value)}
      onBlur={() => onChange(keyProp, localValue, elem)}
    />
  );
};
