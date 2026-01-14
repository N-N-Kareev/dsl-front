"use client";
import React, { useState } from "react";
import { TextField, Stack } from "@mui/material";
import MuiCheckboxButton from "@/src/components/Dashboards/Sidebar/components/Settings/Sections/WidgetConfigurationSection";
import { ComponentType } from "@/src/components/ScriptWizard/config/componentTypes";
import { store } from "@/src/store/store";
import { updateConfigurationValueWidgetTemplateDraftMappingConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftMappingConfigurations/updateConfigurationValueWidgetTemplateDraftMappingConfigurationsAction";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { updateElementOnTabWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/updateElementOnTabWidgetTemplateDraftConfigurationsAction";

export const RenderField: React.FC<{
  type: ComponentType;
  value: any;
  elem?: any | null;
  widgetTemplateMappingDraftId?: string;
}> = ({ value, elem, widgetTemplateMappingDraftId }) => {
  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft,
  );
  const elemType = elem.type;

  const [localValue, setLocalValue] = useState(() => {
    switch (elemType) {
      case "TEXT":
      case "EMAIL":
      case "PASSWORD":
      case "LOGIN":
      case "PHONE":
      case "REDACTOR":
      case "LINES":
        return value?.value ?? "";

      case "NUMBER":
      case "COUNTER":
      case "PROGRESS":
      case "RANGE":
        return value?.value ?? 0;

      case "COLOR":
        return value?.value ?? "#000000";

      case "CHECKBOX":
      case "TOGGLE":
        return !!value?.value;

      case "LINK":
        return value ?? { name: "", value: "" };

      case "BUTTON":
        if (Array.isArray(value?.values)) return value.values.join(",");
        if (typeof value?.value === "string") return value.value;
        return "";

      default:
        return value ?? "";
    }
  });

  if (!elem) return null;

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

  const saveText = (val: string) => {
    const transformed = { value: val ?? "" };
    setLocalValue(val);
    if (widgetTemplateMappingDraftId) {
      store.dispatch(
        updateConfigurationValueWidgetTemplateDraftMappingConfigurationsAction(
          widgetTemplateDraft.draftId,
          elem.draftId,
          elem.metadata,
          elem.name,
          elem.x,
          elem.y,
          elem.width,
          elem.height,
          transformed,
        ),
      );
    } else {
      store.dispatch(
        updateElementOnTabWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraft.draftId,
          elem.draftId,
          elem.metadata,
          elem.name,
          elem.x,
          elem.y,
          elem.width,
          elem.height,
          transformed,
        ),
      );
    }
  };

  const saveNumber = (val: number) => {
    const transformed = { value: val ?? 0 };
    setLocalValue(val);
    if (widgetTemplateMappingDraftId) {
      store.dispatch(
        updateConfigurationValueWidgetTemplateDraftMappingConfigurationsAction(
          widgetTemplateDraft.draftId,
          elem.draftId,
          elem.metadata,
          elem.name,
          elem.x,
          elem.y,
          elem.width,
          elem.height,
          transformed,
        ),
      );
    } else {
      store.dispatch(
        updateElementOnTabWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraft.draftId,
          elem.draftId,
          elem.metadata,
          elem.name,
          elem.x,
          elem.y,
          elem.width,
          elem.height,
          transformed,
        ),
      );
    }
  };

  const saveColor = (val: string) => {
    const transformed = { value: val ?? "#000000" };
    setLocalValue(val);
    if (widgetTemplateMappingDraftId) {
      store.dispatch(
        updateConfigurationValueWidgetTemplateDraftMappingConfigurationsAction(
          widgetTemplateDraft.draftId,
          elem.draftId,
          elem.metadata,
          elem.name,
          elem.x,
          elem.y,
          elem.width,
          elem.height,
          transformed,
        ),
      );
    } else {
      store.dispatch(
        updateElementOnTabWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraft.draftId,
          elem.draftId,
          elem.metadata,
          elem.name,
          elem.x,
          elem.y,
          elem.width,
          elem.height,
          transformed,
        ),
      );
    }
  };

  const saveCheckbox = (val: boolean) => {
    const transformed = { value: !!val };
    setLocalValue(val);
    if (widgetTemplateMappingDraftId) {
      store.dispatch(
        updateConfigurationValueWidgetTemplateDraftMappingConfigurationsAction(
          widgetTemplateDraft.draftId,
          elem.draftId,
          elem.metadata,
          elem.name,
          elem.x,
          elem.y,
          elem.width,
          elem.height,
          transformed,
        ),
      );
    } else {
      store.dispatch(
        updateElementOnTabWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraft.draftId,
          elem.draftId,
          elem.metadata,
          elem.name,
          elem.x,
          elem.y,
          elem.width,
          elem.height,
          transformed,
        ),
      );
    }
  };

  const saveButton = (val: string) => {
    const arr = val.includes(",")
      ? val
          .split(",")
          .map((v) => v.trim())
          .filter((v) => v !== "")
      : [val.trim()];

    const transformed = { values: arr };

    setLocalValue(val);
    if (widgetTemplateMappingDraftId) {
      store.dispatch(
        updateConfigurationValueWidgetTemplateDraftMappingConfigurationsAction(
          widgetTemplateDraft.draftId,
          elem.draftId,
          elem.metadata,
          elem.name,
          elem.x,
          elem.y,
          elem.width,
          elem.height,
          transformed,
        ),
      );
    } else {
      store.dispatch(
        updateElementOnTabWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraft.draftId,
          elem.draftId,
          elem.metadata,
          elem.name,
          elem.x,
          elem.y,
          elem.width,
          elem.height,
          transformed,
        ),
      );
    }
  };

  const saveLink = (val: { name: string; value: string }) => {
    const transformed = { name: val.name ?? "", value: val.value ?? "" };
    setLocalValue(val);
    if (widgetTemplateMappingDraftId) {
      store.dispatch(
        updateConfigurationValueWidgetTemplateDraftMappingConfigurationsAction(
          widgetTemplateDraft.draftId,
          elem.draftId,
          elem.metadata,
          elem.name,
          elem.x,
          elem.y,
          elem.width,
          elem.height,
          transformed,
        ),
      );
    } else {
      store.dispatch(
        updateElementOnTabWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraft.draftId,
          elem.draftId,
          elem.metadata,
          elem.name,
          elem.x,
          elem.y,
          elem.width,
          elem.height,
          transformed,
        ),
      );
    }
  };

  if (elemType === "CHECKBOX" || elemType === "TOGGLE") {
    return <MuiCheckboxButton checked={!!localValue} onChange={saveCheckbox} />;
  }

  if (
    [
      "TEXT",
      "EMAIL",
      "PASSWORD",
      "LOGIN",
      "PHONE",
      "REDACTOR",
      "LINES",
    ].includes(elemType)
  ) {
    const multiline = elemType === "LINES" || elemType === "REDACTOR";
    return (
      <TextField
        fullWidth
        size="small"
        multiline={multiline}
        minRows={multiline ? 3 : 1}
        value={localValue ?? ""}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={() => saveText(localValue ?? "")}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !multiline) saveText(localValue ?? "");
        }}
        sx={customInputStyle}
      />
    );
  }

  if (["NUMBER", "COUNTER", "PROGRESS", "RANGE"].includes(elemType)) {
    const min = elem.metadata?.min ?? 0;
    const max = elem.metadata?.max ?? 100;
    const step = elem.metadata?.step ?? 1;
    return (
      <TextField
        type="number"
        fullWidth
        size="small"
        value={localValue ?? 0}
        onChange={(e) => setLocalValue(Number(e.target.value))}
        onBlur={() => saveNumber(Number(localValue ?? 0))}
        InputProps={{ inputProps: { min, max, step } }}
        sx={customInputStyle}
      />
    );
  }

  if (elemType === "COLOR") {
    return (
      <TextField
        type="color"
        fullWidth
        size="small"
        value={localValue ?? "#000000"}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={() => saveColor(localValue ?? "#000000")}
        InputLabelProps={{ shrink: true }}
        sx={customInputStyle}
      />
    );
  }

  if (elemType === "BUTTON") {
    return (
      <TextField
        fullWidth
        size="small"
        value={localValue ?? ""}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={() => saveButton(localValue ?? "")}
        sx={customInputStyle}
      />
    );
  }

  if (elemType === "LINK") {
    const linkVal = localValue ?? { name: "", value: "" };
    return (
      <Stack direction="row" gap="6px" marginLeft="15px">
        <TextField
          fullWidth
          size="small"
          value={linkVal.name}
          onChange={(e) => setLocalValue({ ...linkVal, name: e.target.value })}
          onBlur={() => saveLink(localValue)}
          sx={customInputStyle}
        />
        <TextField
          fullWidth
          size="small"
          value={linkVal.value}
          onChange={(e) => setLocalValue({ ...linkVal, value: e.target.value })}
          onBlur={() => saveLink(localValue)}
          sx={customInputStyle}
        />
      </Stack>
    );
  }

  return null;
};
