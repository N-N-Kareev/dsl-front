"use client";

import { DoneIcon } from "@/public/icons/Done.icon";
import { IconButton } from "@mui/material";
import { useEffect, useState } from "react";

export const CustomCheckbox = ({
  scriptItem,
  disabled,
  activeCheckbox,
  method,
}: {
  scriptItem?: boolean;
  disabled?: boolean;
  activeCheckbox?: boolean;
  method?: () => void;
}): JSX.Element => {
  const [active, setActive] = useState<boolean>(false);

  useEffect(() => {
    if (activeCheckbox) {
      setActive(activeCheckbox);
    }
  }, [activeCheckbox]);

  useEffect(() => {
    if (scriptItem) {
      setActive(scriptItem);
    }
  }, []);
  const handleClick = () => {
    if (disabled) return;
    setActive((prev) => !prev);
    if (method) method();
  };
  return (
    <IconButton
      disableTouchRipple={true}
      onClick={handleClick}
      sx={{
        width: "24px",
        height: "24px",
        backgroundColor: active ? "#4170FF" : "transparent",
        border: active ? "none" : "1px solid #FFFFFF26",
        borderRadius: "2px",
        padding: 0,
        "&:hover": {
          backgroundColor: active ? "#4170FF" : "transparent",
        },
        "&:active": {
          backgroundColor: active ? "#4170FF" : "transparent",
        },
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {active && <DoneIcon />}
    </IconButton>
  );
};
