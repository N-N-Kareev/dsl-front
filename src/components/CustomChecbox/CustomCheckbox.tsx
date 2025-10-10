"use client";

import { DoneIcon } from "@/public/icons/Done.icon";
import { IconButton } from "@mui/material";

export const CustomCheckbox = ({
  disabled,
  activeCheckbox = false,
  method,
}: {
  disabled?: boolean;
  activeCheckbox?: boolean;
  method?: () => void;
}): JSX.Element => {
  const handleClick = () => {
    if (disabled) return;
    if (method) method();
  };

  return (
    <IconButton
      disableTouchRipple
      onClick={handleClick}
      sx={{
        width: "24px",
        height: "24px",
        backgroundColor: activeCheckbox ? "#4170FF" : "transparent",
        border: activeCheckbox ? "none" : "1px solid #FFFFFF26",
        borderRadius: "2px",
        padding: 0,
        "&:hover": {
          backgroundColor: activeCheckbox ? "#4170FF" : "transparent",
        },
        "&:active": {
          backgroundColor: activeCheckbox ? "#4170FF" : "transparent",
        },
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {activeCheckbox && <DoneIcon />}
    </IconButton>
  );
};
