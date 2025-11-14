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
import React, { useState } from "react";
import SettingsBuilderCSSUI from "../SettingsBuilderCSSUI/SettingsBuilderCSSUI";
import { useRouter } from "next/navigation";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { store } from "@/src/store/store";
import { updateWidgetTemplateDraftMappingsAction } from "@/src/store/actions/updateWidgetTemplateDraftMappingsAction";

const WidgetSettingsBuilderMapping = ({
  widgetTemplateDraftId,
  widgetTemplateId,
  departmentId,
}: {
  widgetTemplateDraftId: string;
  widgetTemplateId: string;
  departmentId: string;
}) => {
  const [selectData, setSelectData] = useState("default");
  const [activeMappingButton, setActiveMappingButton] = useState<string>();

  const router = useRouter();

  const widgetTemplateDraftMappings = useAppSelector(
    (state) => state.widgetTemplateDraftMappings,
  );

  // const handleToggleInput = (
  //   widgetTemplateDraftId: string,
  //   widgetTemplateMappingDraftId: string,
  //   types: string[],
  //   multiple: boolean,
  //   twoWayBinding: boolean,
  //   required: boolean,
  // ) => {
  //   store.dispatch(
  //     updateWidgetTemplateDraftMappingsAction(
  //       widgetTemplateDraftId,
  //       widgetTemplateMappingDraftId,
  //       types,
  //       multiple,
  //       !twoWayBinding,
  //       required,
  //     ),
  //   );
  // };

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

  const sortedMappings = Array.isArray(widgetTemplateDraftMappings?.mappings)
    ? [...widgetTemplateDraftMappings.mappings].sort((a, b) => {
        const nameA = a.name.toLowerCase();
        const nameB = b.name.toLowerCase();
        return nameA.localeCompare(nameB, undefined, {
          numeric: true,
          sensitivity: "base",
        });
      })
    : [];

  console.log("sortedMappings", sortedMappings);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "17px",
        width: "100%",
      }}
    >
      {sortedMappings.map((mapping, index) => (
        <Box
          key={index}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "17px",
            width: "100%",
          }}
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
            {/* <Box
              sx={{
                display: "flex",
                gap: "15px",
                alignItems: "center",
              }}
            >
              <TypographyMontserrat500>Input</TypographyMontserrat500>
              <Switch
                checked={mapping.twoWayBinding}
                onChange={() =>
                  handleToggleInput(
                    widgetTemplateDraftId,
                    mapping.draftId,
                    mapping.types,
                    mapping.multiple,
                    mapping.twoWayBinding,
                    mapping.required,
                  )
                }
              />
            </Box> */}
            <Select
              value={selectData}
              onChange={(event: SelectChangeEvent<string>) => {
                setSelectData(event.target.value);
              }}
              sx={{
                color: "white",
                width: "180px",
                height: "34px",
                backgroundColor: "rgba(255, 255, 255, 0.15)",
                border: "none",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                "& .MuiOutlinedInput-root": {
                  border: "none",
                },
                "& .MuiSvgIcon-root": {
                  color: "white",
                },
                "&:hover .MuiOutlinedInput-notchedOutline, &:focus .MuiOutlinedInput-notchedOutline":
                  {
                    borderColor: "transparent",
                  },
              }}
              MenuProps={{
                PaperProps: {
                  sx: {
                    backgroundColor: "black",
                    color: "white",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                  },
                },
              }}
            >
              <MenuItem value="default">Date</MenuItem>
            </Select>
            <Box
              sx={{
                display: "flex",
                gap: "9px",
                alignItems: "center",
              }}
            >
              <Switch
                checked={mapping.required}
                onChange={() => {
                  handleToggleRequired(
                    widgetTemplateDraftId,
                    mapping.draftId,
                    mapping.types,
                    mapping.multiple,
                    mapping.twoWayBinding,
                    mapping.required,
                  );
                }}
              />
              <TypographyMontserrat500>Required Field</TypographyMontserrat500>
            </Box>
            <Box
              sx={{
                display: "flex",
                gap: "9px",
                alignItems: "center",
              }}
            >
              <Switch
                checked={mapping.multiple}
                onChange={() => {
                  handleToggleMultiple(
                    widgetTemplateDraftId,
                    mapping.draftId,
                    mapping.types,
                    mapping.multiple,
                    mapping.twoWayBinding,
                    mapping.required,
                  );
                }}
              />
              <TypographyMontserrat500>Multiple</TypographyMontserrat500>
            </Box>
            <Box
              sx={{
                display: "flex",
                gap: "26px",
              }}
            >
              <MediumMUIButton
                onClick={() => {
                  router.push(
                    sanitizePath(
                      `/widget_configuration?departmentId=${departmentId}&widgetTemplateId=${widgetTemplateId}&widgetTemplateMappingId=${mapping.sourceId}`,
                    ),
                  );
                }}
              >
                <TypographyMontserrat500
                  sx={{ color: "white", fontSize: "16px" }}
                >
                  ADD CSS UI
                </TypographyMontserrat500>
              </MediumMUIButton>
              <MediumMUIButton onClick={() => {}}>
                <TypographyMontserrat500
                  sx={{ color: "white", fontSize: "16px" }}
                >
                  Remove
                </TypographyMontserrat500>
              </MediumMUIButton>
            </Box>
            <IconButton
              onClick={() => {
                if (mapping.sourceId === activeMappingButton) {
                  setActiveMappingButton("");
                } else {
                  setActiveMappingButton(mapping.sourceId);
                }
              }}
            >
              {activeMappingButton !== mapping.sourceId ? (
                <ArrowUpIcon />
              ) : (
                <ArrowRightIcon sx={{ color: "white" }} />
              )}
            </IconButton>
          </Box>
          {activeMappingButton === mapping.sourceId && (
            <Box sx={{ marginLeft: "50px" }}>
              <SettingsBuilderCSSUI isCSSUI />
            </Box>
          )}
        </Box>
      ))}
    </Box>
  );
};

export default WidgetSettingsBuilderMapping;
