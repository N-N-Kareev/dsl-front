import React, { useEffect, useState } from "react";
import {
  TextField,
  Select as SelectMUI,
  MenuItem,
  FormControl,
  Slider,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  IconButton,
  Stack,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import clsx from "clsx";
import { store } from "@/src/store/store";
import { getWidgetDraftConfigurationsAction } from "@/src/store/actions/WidgetDraftConfigurations/getWidgetDraftConfigurationsAction";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { updateConfigurationValueWidgetDraftConfigurationsAction } from "@/src/store/actions/WidgetDraftConfigurations/updateConfigurationValueWidgetDraftConfigurationsAction";
import { uploadFilesConfigurationsRequest } from "@/src/requests/WidgetConfigurations/uploadWidgetConfigurationsRequest";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { getWidgetMappingDraftConfigurationsAction } from "@/src/store/actions/WidgetMappingDraftConfigurations/getWidgetMappingDraftConfigurationsAction";
import { updateConfigurationValueWidgetMappingDraftConfigurationsAction } from "@/src/store/actions/WidgetMappingDraftConfigurations/updateConfigurationValueWidgetMappingDraftConfigurationsAction";

export default function MuiCheckboxButton({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <IconButton
      onClick={() => {
        onChange(!checked);
        console.log("click", !checked);
      }}
      disableRipple
      sx={{
        width: 28,
        height: 28,
        borderRadius: "4px",
        border: !checked ? "2px solid white" : "none",
        backgroundColor: checked ? "rgba(65,112,255,1)" : "transparent",
        padding: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        "&:hover": {
          backgroundColor: checked
            ? "rgba(65,112,255,0.9)"
            : "rgba(255,255,255,0.1)",
        },
      }}
    >
      {checked && (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      )}
    </IconButton>
  );
}

// Маппинг типов файлов на assetCategory/resourceType
const getUploadConfig = (fieldType: string) => {
  switch (fieldType) {
    case "FILE":
    case "VIEW_DOC":
      return { resourceType: "WIDGET_CONF", assetCategory: "FILES" };
    case "CIRCLE_IMAGE":
    case "ICON":
      return { resourceType: "WIDGET_CONF", assetCategory: "LOGOS" };
    default:
      return null;
  }
};

export const WidgetConfigurationSection = ({
  widgetDraftId,
  widgetMappingDraftId,
}: {
  widgetDraftId: string;
  widgetMappingDraftId?: string;
}) => {
  const [sections, setSections] = useState<any[]>([]);
  const [values, setValues] = useState<Record<string, any>>({});

  const widgetDraftConfigurations = useSelector(
    (state: State) => state.widgetDraftConfigurations,
  );

  const widgetMappingDraftConfigurations = useSelector(
    (state: State) => state.widgetMappingDraftConfigurations,
  );

  useEffect(() => {
    if (widgetMappingDraftId) {
      store.dispatch(
        getWidgetMappingDraftConfigurationsAction(
          widgetDraftId,
          "MAPPING",
          widgetMappingDraftId,
        ),
      );
    } else {
      store.dispatch(getWidgetDraftConfigurationsAction(widgetDraftId, "UI"));
    }
  }, [widgetDraftId, widgetMappingDraftId]);

  // useEffect(() => {
  //   if (!widgetDraftConfigurations?.sections) {
  //     setSections([]);
  //     return;
  //   }

  //   const uiSections = widgetDraftConfigurations.sections.filter(
  //     (s: any) => s.type === "UI",
  //   );
  //   setSections(uiSections);

  //   const initialValues: Record<string, any> = {};

  //   uiSections.forEach((section) => {
  //     section?.tabs?.[0]?.elements?.forEach((el: any) => {
  //       switch (el.type) {
  //         case "SELECT_MENU":
  //         case "SELECT":
  //         case "BUTTON":
  //           initialValues[el.id] = el.value?.values ?? [];
  //           break;
  //         case "CHECKBOX":
  //         case "TOGGLE":
  //           initialValues[el.id] = !!el.value?.value;
  //           break;
  //         case "NUMBER":
  //         case "COUNTER":
  //         case "RANGE":
  //         case "PROGRESS":
  //           initialValues[el.id] =
  //             typeof el.value?.value === "number" ? el.value.value : 0;
  //           break;
  //         case "COLOR":
  //           initialValues[el.id] = el.value?.value ?? "#000000";
  //           break;
  //         case "LINK":
  //           initialValues[el.id] = {
  //             name: el.value?.name ?? "",
  //             value: el.value?.value ?? "",
  //           };
  //           break;
  //         case "TEXT":
  //         case "PHONE":
  //         case "EMAIL":
  //         case "PASSWORD":
  //         case "REDACTOR":
  //         case "LOGIN":
  //         case "LABEL":
  //         case "LINES":
  //           initialValues[el.id] = el.value?.value ?? "";
  //           break;
  //         case "FILE":
  //         case "CIRCLE_IMAGE":
  //         case "ICON":
  //         case "VIEW_DOC":
  //           initialValues[el.id] = el.value ?? null;
  //           break;
  //         case "DATE":
  //           initialValues[el.id] = el.value ?? {};
  //           break;
  //         default:
  //           initialValues[el.id] = el.value ?? null;
  //       }
  //     });
  //   });

  //   setValues(initialValues);
  // }, [widgetDraftConfigurations]);

  useEffect(() => {
    const source = widgetMappingDraftId
      ? widgetMappingDraftConfigurations
      : widgetDraftConfigurations;

    if (!source?.sections) {
      setSections([]);
      return;
    }

    // больше НЕ фильтруем по type === "UI"
    const rawSections = source.sections;
    setSections(rawSections);

    const initialValues: Record<string, any> = {};

    rawSections.forEach((section) => {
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
          case "LOGIN":
          case "LABEL":
          case "LINES":
            initialValues[el.id] = el.value?.value ?? "";
            break;

          case "FILE":
          case "CIRCLE_IMAGE":
          case "ICON":
          case "VIEW_DOC":
            initialValues[el.id] = el.value ?? null;
            break;

          case "DATE":
            initialValues[el.id] = el.value ?? {};
            break;

          default:
            initialValues[el.id] = el.value ?? null;
        }
      });
    });

    setValues(initialValues);
  }, [widgetDraftConfigurations, widgetMappingDraftConfigurations]);

  const updateValue = (id: string, newVal: any) => {
    setValues((prev) => ({ ...prev, [id]: newVal }));
  };

  // ⬅⬅⬅ ОБНОВЛЕННО: добавлен rawValue
  const triggerSave = async (
    id: string,
    fieldType?: string,
    rawValue?: any,
    sectionId?: string,
  ) => {
    const uploadConfig = getUploadConfig(fieldType || "");

    let value = rawValue ?? values[id];

    switch (fieldType) {
      case "TEXT":
      case "PHONE":
      case "EMAIL":
      case "PASSWORD":
      case "REDACTOR":
      case "LOGIN":
        value = { value: value ?? "" };
        break;

      case "NUMBER":
      case "RANGE":
      case "COUNTER":
      case "PROGRESS":
        value = { value: Number(value ?? 0) };
        break;

      case "COLOR":
        value = { value: value ?? "#000000" };
        break;

      case "CHECKBOX":
      case "TOGGLE":
        value = { value: !value };
        break;

      case "SELECT":
      case "SELECT_MENU":
      case "BUTTON":
        const arr = value.includes(",")
          ? value
              .split(",")
              .map((v: any) => v.trim())
              .filter((v: any) => v !== "")
          : [value.trim()];
        console.log("arr", arr);

        value = { values: arr };
        break;

      case "LINK":
        value = { value: value?.value ?? "", name: value?.name ?? "" };
        break;

      case "FILE":
      case "CIRCLE_IMAGE":
      case "ICON":
      case "VIEW_DOC":
        console.log("upload file raw =", rawValue);
        console.log("upload file final =", value);

        if (value && uploadConfig && sectionId) {
          console.log("uploadFilesConfigurationsRequest ->", value);

          const uploaded = await uploadFilesConfigurationsRequest({
            resourceType: uploadConfig.resourceType as
              | "WIDGET_TEMPLATE_CONF_ELEMENT"
              | "WIDGET_CONF",
            assetCategory: uploadConfig.assetCategory as "LOGOS" | "FILES",
            file: value,
            resourceId: sectionId,
            draftId: id,
          });

          if (uploaded) value = uploaded;
        }

        value = value ?? {};
        break;

      default:
        value = value ?? {};
        break;
    }

    if (widgetMappingDraftId) {
      store.dispatch(
        updateConfigurationValueWidgetMappingDraftConfigurationsAction(
          widgetDraftId,
          id,
          value,
          widgetMappingDraftId,
        ),
      );
    } else {
      store.dispatch(
        updateConfigurationValueWidgetDraftConfigurationsAction(
          widgetDraftId,
          id,
          value,
        ),
      );
    }
  };

  const getOptions = (el: any): string[] => {
    if (!el?.value) return [];
    return Array.isArray(el.value.values) ? el.value.values : [];
  };

  const customInputStyle = {
    mb: 1,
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

  const renderElement = (el: any, sectionId: string) => {
    const key = el.id;
    const v = values[key];

    switch (el.type) {
      case "SELECT_MENU":
      case "SELECT": {
        const options = getOptions(el);
        const value = Array.isArray(v) ? (v[0] ?? "") : (v ?? "");
        return (
          <FormControl fullWidth size="small" sx={{ gap: "6px" }} key={key}>
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              {el.name}
            </TypographyMontserrat500>
            <SelectMUI
              value={value}
              onChange={(e) => updateValue(key, [e.target.value])}
              onBlur={() => triggerSave(key, el.type)}
              sx={{
                background: "#D3D6E740",
                width: "100%",
                color: "#FFF",
                fontFamily: "Montserrat",
                fontSize: "14px",
                fontWeight: "500",
                lineHeight: "35px",
                borderRadius: "6px",
                pl: "12px",
                height: "34px",
              }}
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
          <Stack direction="column" gap="6px" key={key}>
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              {el.name}
            </TypographyMontserrat500>
            <MuiCheckboxButton
              checked={!!v}
              onChange={(checked) => {
                updateValue(key, checked);
                triggerSave(key, el.type);
              }}
            />
          </Stack>
        );

      case "TEXT":
      case "PHONE":
      case "EMAIL":
      case "PASSWORD":
      case "REDACTOR":
      case "LOGIN":
      case "LABEL":
      case "LINES":
        return (
          <Stack key={key} direction="column" gap="6px">
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              {el.name}
            </TypographyMontserrat500>
            <TextField
              fullWidth
              size="small"
              value={v ?? ""}
              onChange={(e) => updateValue(key, e.target.value)}
              onBlur={() => triggerSave(key, el.type)}
              onKeyDown={(e) => e.key === "Enter" && triggerSave(key, el.type)}
              sx={customInputStyle}
            />
          </Stack>
        );

      case "NUMBER":
      case "COUNTER":
      case "PROGRESS":
        return (
          <Stack key={key} direction="column" gap="6px">
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              {el.name}
            </TypographyMontserrat500>
            <TextField
              type="number"
              fullWidth
              size="small"
              value={v ?? ""}
              onChange={(e) => updateValue(key, e.target.value)}
              onBlur={() => triggerSave(key, el.type)}
              onKeyDown={(e) => e.key === "Enter" && triggerSave(key, el.type)}
              sx={customInputStyle}
            />
          </Stack>
        );

      case "RANGE": {
        const min = el.metadata?.min ?? 0;
        const max = el.metadata?.max ?? 100;
        const step = el.metadata?.step ?? 1;
        return (
          <Stack key={key} direction="column" gap="6px">
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              {el.name}: {v ?? min}
            </TypographyMontserrat500>
            <Slider
              value={v ?? min}
              min={min}
              max={max}
              step={step}
              onChange={(_, nv) => updateValue(key, nv as number)}
              onChangeCommitted={() => triggerSave(key, el.type)}
            />
          </Stack>
        );
      }

      case "COLOR":
        return (
          <Stack key={key} direction="column" gap="6px">
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              {el.name}
            </TypographyMontserrat500>
            <TextField
              type="color"
              fullWidth
              size="small"
              value={v ?? "#000000"}
              onChange={(e) => updateValue(key, e.target.value)}
              onBlur={() => triggerSave(key, el.type)}
              InputLabelProps={{ shrink: true }}
            />
          </Stack>
        );

      case "LINK": {
        const linkVal = v ?? { name: "", value: "" };
        return (
          <Stack key={key} direction="column" gap="6px">
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              Link
            </TypographyMontserrat500>
            <Stack direction="column" gap="6px" marginLeft="15px">
              <TextField
                fullWidth
                size="small"
                value={linkVal.name}
                onChange={(e) =>
                  updateValue(key, { ...linkVal, name: e.target.value })
                }
                onBlur={() => triggerSave(key, el.type)}
                sx={customInputStyle}
              />
              <TextField
                fullWidth
                size="small"
                value={linkVal.value}
                onChange={(e) =>
                  updateValue(key, { ...linkVal, value: e.target.value })
                }
                onBlur={() => triggerSave(key, el.type)}
                sx={customInputStyle}
              />
            </Stack>
          </Stack>
        );
      }

      case "FILE":
      case "CIRCLE_IMAGE":
      case "ICON":
      case "VIEW_DOC":
        return (
          <Stack key={key} direction="column" gap="6px">
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              {el.name}
            </TypographyMontserrat500>

            <label
              htmlFor={`file-input-${key}`}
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
              {v?.name || "Выбрать файл"}
            </label>

            <input
              id={`file-input-${key}`}
              type="file"
              style={{ display: "none" }}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                console.log("onChange FILE =", file);

                updateValue(key, file);

                // ⬅⬅⬅ здесь самое важное
                await triggerSave(el.id, el.type, file, sectionId);
              }}
            />
          </Stack>
        );

      case "DATE":
        return (
          <Stack key={key} direction="column" gap="6px">
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              {el.name}
            </TypographyMontserrat500>
          </Stack>
        );

      case "BUTTON":
        return (
          <Stack key={key} direction="column" gap="6px">
            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
              {el.name}
            </TypographyMontserrat500>
            <TextField
              fullWidth
              size="small"
              value={v ?? ""}
              onChange={(e) => updateValue(key, e.target.value)}
              onBlur={() => triggerSave(key, el.type)}
              onKeyDown={(e) => e.key === "Enter" && triggerSave(key, el.type)}
              sx={customInputStyle}
            />
          </Stack>
        );

      default:
        return null;
    }
  };

  return (
    <Box
      className={clsx("flex flex-col gap-2 p-2")}
      sx={{
        width: 260,
        // height: "100vh",
        overflowY: "auto",
        // paddingBottom: "250px",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        "&::-webkit-scrollbar": { display: "none" },
      }}
    >
      {sections.map((section) => (
        <Accordion
          key={section.id}
          disableGutters
          sx={{
            backgroundColor: "transparent",
            boxShadow: "none",
            "&:before": { display: "none" },
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}
            sx={{ backgroundColor: "transparent", px: 0, py: 0 }}
          >
            <TypographyMontserrat500 sx={{ color: "white", fontSize: "16px" }}>
              {section.name ?? `Section ${section.index}`}
            </TypographyMontserrat500>
          </AccordionSummary>
          <AccordionDetails sx={{ backgroundColor: "transparent", p: 0 }}>
            <Stack direction="column" gap="16px">
              {section?.tabs?.[0]?.elements?.map((el: any) => (
                <React.Fragment key={el.id}>
                  {renderElement(el, section.id)}
                </React.Fragment>
              ))}
            </Stack>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};
