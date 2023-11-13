"use client";

import { useState } from "react";

import { Box, TextField } from "@mui/material";

import { ExitIcon } from "@/public/icons/Exit.icon";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { SunOrMoonIcon } from "@/public/icons/SunOrMoon.icon";
import { NotificationsIcon } from "@/public/icons/Notifications.icon";

import { ProfileModal } from "../ProfileModal/ProfileModal";

import { FilterButton, FullScreenButton, HeaderBox, input } from "./style";
import { Props } from "./interfaces";
import { FilterTwoIcon } from "@/public/icons/FilterTwo.icon";
import { FullScreenIcon } from "@/public/icons/FullScreen.icon";
import { IconButtonWithoutBackground } from "@/src/styles/muiStyledGlobal";

export const Header = ({ openSearch }: Props): JSX.Element => {
	const [open, setOpen] = useState<boolean>(false);

	const handleOpen = () => setOpen(true);

	return (
		<HeaderBox openSearch={openSearch}>
			{openSearch && (
				<Box
					sx={{
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						gap: "14px",
						marginRight: "auto",
					}}
				>
					<TextField
						placeholder="Search"
						InputProps={input}
						name="xyz123"
						id="xyz123"
						autoComplete="xyz123"
					/>
					<FilterButton>
						<FilterTwoIcon />
					</FilterButton>
					<FullScreenButton>
						<FullScreenIcon />
					</FullScreenButton>
				</Box>
			)}
			<Box
				sx={{
					display: "flex",
					justifyContent: "center",
					alignItems: "center",
					gap: "24px",
					marginRight: "69px",
				}}
			>
				<Box
					sx={{
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						gap: "10px",
					}}
				>
					<SunOrMoonIcon />
					<ArrowUpIcon />
				</Box>
				<NotificationsIcon />
				<IconButtonWithoutBackground
					onClick={handleOpen}
					disableTouchRipple={true}
				>
					<ExitIcon />
				</IconButtonWithoutBackground>
			</Box>
			<ProfileModal open={open} setOpen={setOpen} />
		</HeaderBox>
	);
};
