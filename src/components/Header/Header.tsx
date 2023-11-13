"use client";

import { useState } from "react";

import { Box, TextField } from "@mui/material";

import { ExitIcon } from "@/public/icons/Exit.icon";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { SunOrMoonIcon } from "@/public/icons/SunOrMoon.icon";
import { NotificationsIcon } from "@/public/icons/Notifications.icon";

import { ProfileModal } from "../ProfileModal/ProfileModal";

import { FilterButton, FullScreenButton, HeaderBox, input } from "./style";
import { Props, PropsTwo } from "./interfaces";
import { FilterTwoIcon } from "@/public/icons/FilterTwo.icon";
import { FullScreenIcon } from "@/public/icons/FullScreen.icon";
import { IconButtonWithoutBackground } from "@/src/styles/muiStyledGlobal";
import { InfoIcon } from "@/public/icons/Info.icon";
import { SearchModal } from "../SearchModal/SearchModal";

export const Header = ({ openSearch, setOpenBar }: PropsTwo): JSX.Element => {
	const [open, setOpen] = useState<boolean>(false);
	const [search, setSearch] = useState<boolean>(false);

	const handleOpen = () => setOpen(true);

	const handleSearchOpen = () => {
		setOpenBar(false);
		setSearch(true);
	};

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
					<FilterButton onClick={handleSearchOpen}>
						<FilterTwoIcon />
					</FilterButton>
					<SearchModal search={search} setSearch={setSearch} />
					<FullScreenButton>
						<FullScreenIcon />
					</FullScreenButton>
					{search && (
						<IconButtonWithoutBackground>
							<InfoIcon />
						</IconButtonWithoutBackground>
					)}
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
