"use client";

import React, { useRef, useState } from "react";
import SettingsBuilderCSSUI from "../SettingsBuilderCSSUI/SettingsBuilderCSSUI";
import { MediumMUIButton } from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Popover } from "@mui/material";
import { Box, Stack } from "@mui/system";
import { ModalItemWorking } from "../../AllModals/ProfileModal/style";

const WidgetSettingsBuilderCSSUI = () => {
  const modalButtons = ["Remove", "Open Constructor"];
  const [openModal, setOpenModal] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <Box sx={{ position: "relative" }}>
      <SettingsBuilderCSSUI isCSSUI />
      <MediumMUIButton
        ref={buttonRef}
        onClick={(event) => {
          setAnchorEl(event.currentTarget);
          setOpenModal(true);
        }}
        sx={{ position: "absolute", top: "0", right: "0" }}
      >
        <TypographyMontserrat500 sx={{ color: "white", fontSize: "16px" }}>
          ...
        </TypographyMontserrat500>
      </MediumMUIButton>
      <Popover
        open={openModal}
        anchorEl={anchorEl}
        onClose={(e) => setOpenModal(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        PaperProps={{
          sx: {
            backgroundColor: "transparent",
          },
        }}
        sx={{
          marginTop: "25px",
        }}
      >
        <Stack
          flexDirection={"column"}
          sx={{
            width: "286px",
            padding: "12px 6px",
            borderRadius: "10px",
            backgroundColor: "rgba(16, 22, 28)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
          }}
        >
          {modalButtons.map((item, index) => (
            <ModalItemWorking
              selected={false}
              key={index}
              onClick={(e) => {}}
              sx={{
                cursor: "pointer",
                p: "10px 0px 10px 24px",
                textTransform: "capitalize",
              }}
            >
              <TypographyMontserrat500
                noWrap
                sx={{ fontSize: "14px", lineHeight: 1 }}
              >
                {item}
              </TypographyMontserrat500>
            </ModalItemWorking>
          ))}
        </Stack>
      </Popover>
    </Box>
  );
};

export default WidgetSettingsBuilderCSSUI;
