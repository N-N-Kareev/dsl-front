"use client";

import { IconButton, Popover } from "@mui/material";
import { Stack } from "@mui/system";
import { useState } from "react";
import { ModalItemWorking } from "../ProfileModal/style";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { FilterIcon } from "@/public/icons/Filter.icon";
import { GroupData } from "@/src/store/counter/groupSlice";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";

export const FilterModal = ({
  groups,
  filter,
  setFilter,
}: {
  groups: GroupData;
  filter: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popper" : undefined;

  return (
    <>
      <IconButton
        onClick={(e) => handleClick(e)}
        disableTouchRipple
        sx={{
          width: "80px",
          height: "44px",
          borderRadius: "4px",
          backgroundColor: "#4170FF",
          "&:hover": {
            backgroundColor: "#547FFF",
          },
          "&:active": {
            backgroundColor: "#6188FF",
          },
          gap: "8px",
        }}
      >
        <FilterIcon />
        <ArrowUpIcon />
      </IconButton>{" "}
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        PaperProps={{
          sx: {
            backgroundColor: "transparent",
          },
        }}
      >
        <Stack
          flexDirection={"column"}
          sx={{
            width: "148px",
            padding: "12px 0",
            borderRadius: "10px",
            backgroundColor: "rgba(16, 22, 28)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
          }}
        >
          {[{ id: "1", name: "All" }, ...(groups?.content || [])].map(
            (item) => (
              <ModalItemWorking
                selected={
                  filter === item.id || (!filter && item.name === "All")
                }
                key={item.id}
                onClick={(e) => {
                  if (item.name === "All") {
                    setFilter("");
                  } else {
                    setFilter(item.id);
                  }
                  handleClick(e);
                }}
                sx={{
                  cursor: "pointer",
                  p: "10px 0px 10px 24px",
                  textTransform: "initial",
                  // height: '200px'
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: "14px", lineHeight: 1 }}
                >
                  {item.name}
                </TypographyMontserrat500>
              </ModalItemWorking>
            ),
          )}
        </Stack>
      </Popover>
    </>
  );
};
