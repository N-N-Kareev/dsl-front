import React, { useEffect, useState } from "react";
import {
  TextField,
  Select as SelectMUI,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  FormControlLabel,
  Slider,
  Typography,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import clsx from "clsx";
import { store } from "@/src/store/store";
import { getWidgetDraftConfigurationsAction } from "@/src/store/actions/WidgetDraftConfigurations/getWidgetDraftConfigurationsAction";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { updateConfigurationValueWidgetDraftConfigurationsAction } from "@/src/store/actions/WidgetDraftConfigurations/updateConfigurationValueWidgetDraftConfigurationsAction";

export const CssSection2 = ({ widgetDraftId }: { widgetDraftId: string }) => {
  const [sections, setSections] = useState<any[]>([]);
  const [values, setValues] = useState<Record<string, any>>({});

  // Load configuration
  useEffect(() => {
    store.dispatch(getWidgetDraftConfigurationsAction(widgetDraftId, "UI"));
  }, [widgetDraftId]);

  const widgetDraftConfigurations = useSelector(
    (state: State) => state.widgetDraftConfigurations,
  );

  // Prepare sections + initial values
  useEffect(() => {
    if (!widgetDraftConfigurations?.sections) {
      setSections([]);
      return;
    }

    const uiSections = widgetDraftConfigurations.sections.filter(
      (s: any) => s.type === "UI",
    );

    setSections(uiSections);

    const initialValues: Record<string, any> = {};

    uiSections.forEach((section) => {
      section?.tabs?.[0]?.elements?.forEach((el: any) => {
        switch (el.type) {
          case "SELECT_MENU":
          case "SELECT":
          case "BUTTON":
            initialValues[el.id] = el.value?.values ?? [];
            break;
          case "CHECKBOX":
          case "TOGGLE":
            initialValues[el.id] = !!el.value?.value;
            break;
          case "NUMBER":
          case "COUNTER":
          case "RANGE":
          case "PROGRESS":
            initialValues[el.id] =
              typeof el.value?.value === "number" ? el.value.value : 0;
            break;
          case "COLOR":
            initialValues[el.id] = el.value?.value ?? "#000000";
            break;
          case "LINK":
            initialValues[el.id] = {
              name: el.value?.name ?? "",
              value: el.value?.value ?? "",
            };
            break;
          case "TEXT":
          case "PHONE":
          case "EMAIL":
          case "PASSWORD":
          case "REDACTOR":
          case "LABEL":
            initialValues[el.id] = el.value?.value ?? "";
            break;
          default:
            initialValues[el.id] = el.value ?? null;
        }
      });
    });

    setValues(initialValues);
  }, [widgetDraftConfigurations]);

  // Update local value
  const updateValue = (id: string, newVal: any) => {
    setValues((prev) => ({ ...prev, [id]: newVal }));
  };

  // Save to server
  const triggerSave = (id: string) => {
    store.dispatch(
      updateConfigurationValueWidgetDraftConfigurationsAction(
        widgetDraftId,
        id,
        values[id],
      ),
    );
  };

  const getOptions = (el: any): string[] => {
    if (!el?.value) return [];
    return Array.isArray(el.value.values) ? el.value.values : [];
  };

  const renderElement = (el: any) => {
    const key = el.id;
    const v = values[key];

    switch (el.type) {
      case "SELECT_MENU":
      case "SELECT": {
        const options = getOptions(el);
        const value = Array.isArray(v) ? (v[0] ?? "") : (v ?? "");

        return (
          <FormControl fullWidth size="small" sx={{ mb: 1 }} key={key}>
            <InputLabel>{el.name}</InputLabel>
            <SelectMUI
              label={el.name}
              value={value}
              onChange={(e) => updateValue(key, e.target.value)}
              onBlur={() => triggerSave(key)}
            >
              {options.map((opt: string) => (
                <MenuItem key={opt} value={opt}>
                  {opt}
                </MenuItem>
              ))}
            </SelectMUI>
          </FormControl>
        );
      }

      case "CHECKBOX":
      case "TOGGLE":
        return (
          <FormControlLabel
            key={key}
            control={
              <Checkbox
                checked={!!v}
                onChange={(_, checked) => updateValue(key, checked)}
                onBlur={() => triggerSave(key)}
              />
            }
            label={el.name}
          />
        );

      case "TEXT":
      case "PHONE":
      case "EMAIL":
      case "PASSWORD":
      case "REDACTOR":
      case "LABEL":
        return (
          <TextField
            key={key}
            label={el.name}
            fullWidth
            size="small"
            sx={{ mb: 1 }}
            value={v ?? ""}
            onChange={(e) => updateValue(key, e.target.value)}
            onBlur={() => triggerSave(key)}
          />
        );

      case "LINK": {
        const linkVal = v ?? { name: "", value: "" };
        return (
          <Box key={key} sx={{ mb: 1 }}>
            <TextField
              label={`${el.name} — text`}
              fullWidth
              size="small"
              sx={{ mb: 0.5 }}
              value={linkVal.name}
              onChange={(e) =>
                updateValue(key, { ...linkVal, name: e.target.value })
              }
              onBlur={() => triggerSave(key)}
            />
            <TextField
              label={`${el.name} — url`}
              fullWidth
              size="small"
              value={linkVal.value}
              onChange={(e) =>
                updateValue(key, { ...linkVal, value: e.target.value })
              }
              onBlur={() => triggerSave(key)}
            />
          </Box>
        );
      }

      case "NUMBER":
      case "COUNTER":
      case "PROGRESS":
        return (
          <TextField
            key={key}
            label={el.name}
            type="number"
            fullWidth
            size="small"
            sx={{ mb: 1 }}
            value={v ?? 0}
            onChange={(e) =>
              updateValue(
                key,
                e.target.value === "" ? "" : Number(e.target.value),
              )
            }
            onBlur={() => triggerSave(key)}
          />
        );

      case "RANGE": {
        const min = el.metadata?.min ?? 0;
        const max = el.metadata?.max ?? 100;
        const step = el.metadata?.step ?? 1;

        return (
          <Box key={key} sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              {el.name}
            </Typography>
            <Slider
              value={v ?? min}
              min={min}
              max={max}
              step={step}
              onChange={(_, nv) => updateValue(key, nv as number)}
              onChangeCommitted={() => triggerSave(key)}
            />
          </Box>
        );
      }

      case "COLOR":
        return (
          <TextField
            key={key}
            label={el.name}
            type="color"
            fullWidth
            size="small"
            sx={{ mb: 1, px: 0.5 }}
            value={v ?? "#000000"}
            onChange={(e) => updateValue(key, e.target.value)}
            onBlur={() => triggerSave(key)}
            InputLabelProps={{ shrink: true }}
          />
        );

      case "FILE":
      case "CIRCLE_IMAGE":
        return (
          <Box key={key} sx={{ mb: 1 }}>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              {el.name}
            </Typography>
            <input
              type="file"
              onChange={(e) => updateValue(key, e.target.files?.[0] ?? null)}
              onBlur={() => triggerSave(key)}
            />
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Box
      className={clsx("flex flex-col gap-2 p-2")}
      sx={{ width: 260, maxHeight: "100%", overflowY: "auto" }}
    >
      {sections.map((section) => (
        <Accordion key={section.id} disableGutters>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography sx={{ fontWeight: 600 }}>
              {section.name ?? `Section ${section.index}`}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {section?.tabs?.[0]?.elements?.map((el: any) => (
              <Box key={el.id}>{renderElement(el)}</Box>
            ))}
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};
