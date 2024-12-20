import { AddCircleOutlineIcon, CrossIcon } from "@/assets/icons";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Popover, TextField } from "@mui/material";
import { Stack } from "@mui/system";
import React from "react";

const KeyContextModal = ({
  openModal,
  anchorEl,
  setOpenModal,
}: {
  openModal: boolean;
  anchorEl: HTMLElement | null;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const items = ["Key1", "Key2", "Key3"];

  return (
    <Popover
      open={openModal}
      anchorEl={anchorEl}
      onClose={(e) => setOpenModal(false)}
      anchorOrigin={{
        vertical: "top",
        horizontal: "center",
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
        marginTop: "40px",
      }}
    >
      <Stack
        flexDirection={"column"}
        sx={{
          width: "182px",
          padding: "12px 6px",
          borderRadius: "10px",
          backgroundColor: "rgba(16, 22, 28)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
        }}
        gap="6px"
      >
        <TextField
          sx={{
            width: "163px",
            height: "30px",
            borderRadius: "10px",
            backgroundColor: "rgba(217, 217, 217, 1)",
          }}
        />
        {items.map((item) => (
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <TypographyMontserrat500 fontSize={14}>
              {item}
            </TypographyMontserrat500>
            <LightBlueIconButton sx={{ width: "30px", height: "30px" }}>
              <CrossIcon color="rgba(255, 255, 255, 1)" />
            </LightBlueIconButton>
          </Stack>
        ))}
        <LightBlueIconButton sx={{ width: "100%", height: "30px", gap: "8px" }}>
          <AddCircleOutlineIcon color="rgba(255, 255, 255, 1)" />
          <TypographyMontserrat500 fontSize={14}>Key</TypographyMontserrat500>
        </LightBlueIconButton>
      </Stack>
    </Popover>
  );
};

export default KeyContextModal;
