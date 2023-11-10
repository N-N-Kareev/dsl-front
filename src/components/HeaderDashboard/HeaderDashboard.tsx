'use client';

import { useState } from "react";

import { Box, IconButton, TextField } from "@mui/material";

import { ExitIcon } from "@/public/icons/Exit.icon";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { SunOrMoonIcon } from "@/public/icons/SunOrMoon.icon";
import { NotificationsIcon } from "@/public/icons/Notifications.icon";

import { ProfileModal } from "../ProfileModal/ProfileModal";

import { style } from "./style";
import { Props } from "./interfaces";
import { FilterTwoIcon } from "@/public/icons/FilterTwo.icon";
import { FullScreenIcon } from "@/public/icons/FullScreen.icon";
import InputAdornment from '@mui/material/InputAdornment';
import { SearchIcon } from "@/public/icons/Search.icon";

export const HeaderDashboard = ({ openSearch }: Props): JSX.Element => {
  const [open, setOpen] = useState<boolean>(false);

  const handleOpen = () => setOpen(true);

  return (
    <Box sx={openSearch ? style.openSearchHeader : style.header}>
      {
        openSearch && (
          <Box sx={style.searchWrapper}>
            <TextField
              placeholder='Search'
              InputProps={style.input}
            />
            <IconButton sx={style.filterButton}>
              <FilterTwoIcon />
            </IconButton>
            <IconButton sx={style.fullScreenButton}>
              <FullScreenIcon />
            </IconButton>
          </Box>
        )
      }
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