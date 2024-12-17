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

const WidgetSettingsBuilderMapping = ({
  widgetTemplateId,
  departmentId,
}: {
  widgetTemplateId: string;
  departmentId: string;
}) => {
  const [selectData, setSelectData] = useState("default");
  const [activeMappintButton, setActiveMappingButton] = useState(false);

  console.log(widgetTemplateId, departmentId);

  const router = useRouter();

  return (
    <Box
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
        <TypographyMontserrat500>Component_name1</TypographyMontserrat500>
        <Box
          sx={{
            display: "flex",
            gap: "15px",
            alignItems: "center",
          }}
        >
          <TypographyMontserrat500>Input</TypographyMontserrat500>
          <Switch />
        </Box>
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
          <Switch />
          <TypographyMontserrat500>Required Field</TypographyMontserrat500>
        </Box>
        <Box
          sx={{
            display: "flex",
            gap: "9px",
            alignItems: "center",
          }}
        >
          <Switch />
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
                  `/widget_configuration?departmentId=${departmentId}&widgetTemplateId=${widgetTemplateId}`,
                ),
              );
            }}
          >
            <TypographyMontserrat500 sx={{ color: "white", fontSize: "16px" }}>
              ADD CSS UI
            </TypographyMontserrat500>
          </MediumMUIButton>
          <MediumMUIButton onClick={() => {}}>
            <TypographyMontserrat500 sx={{ color: "white", fontSize: "16px" }}>
              Remove
            </TypographyMontserrat500>
          </MediumMUIButton>
        </Box>
        <IconButton
          onClick={() => setActiveMappingButton(!activeMappintButton)}
        >
          {activeMappintButton ? (
            <ArrowUpIcon />
          ) : (
            <ArrowRightIcon sx={{ color: "white" }} />
          )}
        </IconButton>
      </Box>
      {activeMappintButton && (
        <Box sx={{ marginLeft: "50px" }}>
          <SettingsBuilderCSSUI isCSSUI />
        </Box>
      )}
      <Box
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          padding: "25px 18px",
          background: "rgba(211, 214, 231, 0.15)",
          gap: "100px",
        }}
      >
        <TypographyMontserrat500>Component_name1</TypographyMontserrat500>
        <Box
          sx={{
            display: "flex",
            gap: "15px",
            alignItems: "center",
          }}
        >
          <TypographyMontserrat500>Input</TypographyMontserrat500>
          <Switch defaultChecked />
        </Box>
      </Box>
    </Box>
  );
};

export default WidgetSettingsBuilderMapping;
