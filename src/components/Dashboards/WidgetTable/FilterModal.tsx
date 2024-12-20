import { AddCircleOutlineIcon, CrossIcon } from "@/assets/icons";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Popover, TextField } from "@mui/material";
import { Box, Stack } from "@mui/system";
import React from "react";

const FilterModal = ({
  openModal,
  anchorEl,
  setOpenModal,
}: {
  openModal: boolean;
  anchorEl: HTMLElement | null;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const items = [
    {
      name: "Greater Than",
      quantity: 1,
    },
    {
      name: "Smaller Than",
      quantity: 1,
    },
    {
      name: "Equal",
      quantity: 1,
    },
    {
      name: "Between",
      quantity: 2,
    },
  ];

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
          width: "400px",
          padding: "12px 36px",
          borderRadius: "10px",
          backgroundColor: "rgba(16, 22, 28)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
        }}
        gap="6px"
      >
        {items.map((item) => (
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <TypographyMontserrat500 fontSize={14}>
              {item.name}
            </TypographyMontserrat500>
            {item.quantity === 1 ? (
              <Box
                sx={{
                  width: "100px",
                  height: "40px",
                  borderRadius: "6px",
                  background: "gray",
                }}
              />
            ) : (
              <Stack direction="row" gap="12px">
                <Box
                  sx={{
                    width: "100px",
                    height: "40px",
                    borderRadius: "6px",
                    background: "gray",
                  }}
                />
                <Box
                  sx={{
                    width: "100px",
                    height: "40px",
                    borderRadius: "6px",
                    background: "gray",
                  }}
                />
              </Stack>
            )}
          </Stack>
        ))}
      </Stack>
    </Popover>
  );
};

export default FilterModal;
