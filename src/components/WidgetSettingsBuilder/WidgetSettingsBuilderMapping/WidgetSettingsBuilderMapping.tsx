"use client";

import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { MediumMUIButton } from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import {
  IconButton,
  MenuItem,
  Select,
  SelectChangeEvent,
  Switch,
} from "@mui/material";
import { Box } from "@mui/system";
import { ArrowRightIcon } from "@mui/x-date-pickers";
import React, { useEffect } from "react";
import SettingsBuilderCSSUI from "../SettingsBuilderCSSUI/SettingsBuilderCSSUI";
import { useRouter } from "next/navigation";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { store } from "@/src/store/store";
import { updateWidgetTemplateDraftMappingsAction } from "@/src/store/actions/updateWidgetTemplateDraftMappingsAction";
import { getWidgetTemplateDraftMappingConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftMappingConfigurations/getWidgetTemplateDraftMappingConfigurationsAction";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";

const WidgetSettingsBuilderMapping = ({
  widgetTemplateDraftId,
  widgetTemplateId,
  departmentId,
}: {
  widgetTemplateDraftId: string;
  widgetTemplateId: string;
  departmentId: string;
}) => {
  const [activeMappingButton, setActiveMappingButton] = React.useState<
    string | null
  >(null);
  const initializedRef = React.useRef(false);
  const router = useRouter();

  const widgetTemplateDraftMappings = useAppSelector(
    (state) => state.widgetTemplateDraftMappings,
  );

  const widgetTemplateDraftMappingConfigurations = useSelector(
    (state: State) => state.widgetTemplateDraftMappingConfigurations,
  );

  const sortedMappings = React.useMemo(
    () =>
      Array.isArray(widgetTemplateDraftMappings?.mappings)
        ? [...widgetTemplateDraftMappings.mappings].sort((a, b) =>
            a.name.localeCompare(b.name, undefined, {
              numeric: true,
              sensitivity: "base",
            }),
          )
        : [],
    [widgetTemplateDraftMappings?.mappings],
  );

  useEffect(() => {
    if (!initializedRef.current && sortedMappings.length > 0) {
      initializedRef.current = true;
      const first = sortedMappings[0];
      setActiveMappingButton(first.draftId);
      store.dispatch(
        getWidgetTemplateDraftMappingConfigurationsAction(
          widgetTemplateDraftId,
          "MAPPING",
          first.draftId,
        ),
      );
    }
  }, [sortedMappings, widgetTemplateDraftId]);

  const handleToggleRequired = (
    widgetTemplateDraftId: string,
    widgetTemplateMappingDraftId: string,
    types: string[],
    multiple: boolean,
    twoWayBinding: boolean,
    required: boolean,
  ) => {
    store.dispatch(
      updateWidgetTemplateDraftMappingsAction(
        widgetTemplateDraftId,
        widgetTemplateMappingDraftId,
        types,
        multiple,
        twoWayBinding,
        !required,
      ),
    );
  };

  const handleToggleMultiple = (
    widgetTemplateDraftId: string,
    widgetTemplateMappingDraftId: string,
    types: string[],
    multiple: boolean,
    twoWayBinding: boolean,
    required: boolean,
  ) => {
    store.dispatch(
      updateWidgetTemplateDraftMappingsAction(
        widgetTemplateDraftId,
        widgetTemplateMappingDraftId,
        types,
        !multiple,
        twoWayBinding,
        required,
      ),
    );
  };

  const handleTypesChange = (
    mappingId: string,
    value: string[],
    mapping: any,
  ) => {
    store.dispatch(
      updateWidgetTemplateDraftMappingsAction(
        widgetTemplateDraftId,
        mappingId,
        value,
        mapping.multiple,
        mapping.twoWayBinding,
        mapping.required,
      ),
    );
  };

  const types: string[] = [
    "INTEGER",
    "REAL",
    "TEXT",
    "RICH_TEXT",
    "TEXT_INPUT",
    "DATE",
    "SELECT",
    "DASHBOARD",
    "EXTERNAL_SELECT",
    "STORAGE_CARD",
    "STORAGE_CARD_LITE",
    "BOOLEAN",
    "FILE",
    "BUTTON",
    "SCRIPT",
    "COLOR",
    "LINK",
    "TASK",
    "DOCUMENT",
    "PROGRESS",
    "NUMBER",
    "NUMBER_INPUT",
    "RATING",
    "MAIL",
    "MAIL_INPUT",
    "PHONE",
    "PHONE_INPUT",
    "PASSWORD_INPUT",
    "LOGIN_INPUT",
    "GRAPH",
    "IMAGE",
    "PANEL_DATA",
  ];

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "17px",
        width: "100%",
      }}
    >
      {sortedMappings.map((mapping: any) => (
        <Box
          key={mapping.draftId}
          sx={{ display: "flex", flexDirection: "column", gap: "17px" }}
        >
          <Box
            sx={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              padding: "25px 18px",
              background: "rgba(211, 214, 231, 0.15)",
              justifyContent: "space-between",
            }}
          >
            <TypographyMontserrat500>{mapping.name}</TypographyMontserrat500>
            <Select
              multiple
              value={mapping.types ?? []}
              onChange={(event: SelectChangeEvent<string[]>) =>
                handleTypesChange(
                  mapping.draftId,
                  event.target.value as string[],
                  mapping,
                )
              }
              sx={{
                color: "white",
                width: "220px",
                height: "34px",
                backgroundColor: "rgba(255, 255, 255, 0.15)",
                border: "none",
                "& .MuiOutlinedInput-notchedOutline": { border: "none" },
                "& .MuiSvgIcon-root": { color: "white" },
              }}
              MenuProps={{
                PaperProps: {
                  sx: {
                    backgroundColor: "black",
                    color: "white",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    maxHeight: "50vh",
                  },
                },
              }}
            >
              {types.map((type) => (
                <MenuItem
                  key={type}
                  value={type}
                  selected={mapping.types?.includes(type)}
                >
                  {type}
                </MenuItem>
              ))}
            </Select>

            <Box sx={{ display: "flex", gap: "9px", alignItems: "center" }}>
              <Switch
                checked={mapping.required}
                onChange={() =>
                  handleToggleRequired(
                    widgetTemplateDraftId,
                    mapping.draftId,
                    mapping.types,
                    mapping.multiple,
                    mapping.twoWayBinding,
                    mapping.required,
                  )
                }
              />
              <TypographyMontserrat500>Required Field</TypographyMontserrat500>
            </Box>

            <Box sx={{ display: "flex", gap: "9px", alignItems: "center" }}>
              <Switch
                checked={mapping.multiple}
                onChange={() =>
                  handleToggleMultiple(
                    widgetTemplateDraftId,
                    mapping.draftId,
                    mapping.types,
                    mapping.multiple,
                    mapping.twoWayBinding,
                    mapping.required,
                  )
                }
              />
              <TypographyMontserrat500>Multiple</TypographyMontserrat500>
            </Box>

            <Box sx={{ display: "flex", gap: "26px" }}>
              <MediumMUIButton
                onClick={() =>
                  router.push(
                    sanitizePath(
                      `/widget_configuration?departmentId=${departmentId}&widgetTemplateId=${widgetTemplateId}&widgetTemplateMappingId=${mapping.sourceId}`,
                    ),
                  )
                }
              >
                <TypographyMontserrat500
                  sx={{ color: "white", fontSize: "16px" }}
                >
                  ADD CSS UI
                </TypographyMontserrat500>
              </MediumMUIButton>

              <MediumMUIButton>
                <TypographyMontserrat500
                  sx={{ color: "white", fontSize: "16px" }}
                >
                  Remove
                </TypographyMontserrat500>
              </MediumMUIButton>
            </Box>
            <IconButton
              onClick={async () => {
                const requestData = await store.dispatch(
                  getWidgetTemplateDraftMappingConfigurationsAction(
                    widgetTemplateDraftId,
                    "MAPPING",
                    mapping.draftId,
                  ),
                );
                console.log("requestData", requestData);

                if (activeMappingButton === mapping.draftId) {
                  setActiveMappingButton(null);
                  return;
                } else {
                  if (
                    //@ts-ignore
                    requestData.sections &&
                    //@ts-ignore
                    requestData.sections.length > 0
                  ) {
                    setActiveMappingButton(mapping.draftId);
                    return;
                  }
                }
              }}
            >
              {activeMappingButton !== mapping.draftId ? (
                <ArrowUpIcon />
              ) : (
                <ArrowRightIcon sx={{ color: "white" }} />
              )}
            </IconButton>
          </Box>

          {activeMappingButton === mapping.draftId &&
            widgetTemplateDraftMappingConfigurations.sections &&
            widgetTemplateDraftMappingConfigurations.sections.length > 0 && (
              <Box sx={{ marginLeft: "50px" }}>
                <SettingsBuilderCSSUI
                  isCSSUI
                  widgetTemplateMappingDraftId={mapping.draftId}
                />
              </Box>
            )}
        </Box>
      ))}
    </Box>
  );
};

export default WidgetSettingsBuilderMapping;
