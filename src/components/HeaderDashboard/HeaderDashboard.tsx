'use client';

import { useState } from "react";

import { Box, IconButton } from "@mui/material";

import { ExitIcon } from "@/public/icons/Exit.icon";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { SunOrMoonIcon } from "@/public/icons/SunOrMoon.icon";
import { NotificationsIcon } from "@/public/icons/Notifications.icon";

import { ProfileModal } from "../ProfileModal/ProfileModal";

import { style } from "./style";

export const HeaderDashboard = (): JSX.Element => {
  const [open, setOpen] = useState<boolean>(false);

  const handleOpen = () => setOpen(true);

  return (
    <Box sx={style.header}>
      <Box sx={style.iconsWrapper}>
        <Box sx={style.wrapper}>
          <SunOrMoonIcon />
          <ArrowUpIcon />
        </Box>
        <NotificationsIcon />
        <IconButton
          onClick={handleOpen}
          sx={style.iconButton}
          disableTouchRipple={true}
        >
          <ExitIcon />
        </IconButton>
      </Box>
      <ProfileModal
        open={open}
        setOpen={setOpen}
      />
    </Box>
  )
}