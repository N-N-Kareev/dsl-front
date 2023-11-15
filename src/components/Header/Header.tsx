"use client";

import { useState } from "react";

import { Box, TextField } from "@mui/material";

import { ExitIcon } from "@/public/icons/Exit.icon";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { SunOrMoonIcon } from "@/public/icons/SunOrMoon.icon";
import { NotificationsIcon } from "@/public/icons/Notifications.icon";

import { ProfileModal } from "../ProfileModal/ProfileModal";

import { FilterButton, input } from "./style";
import { PropsTwo } from "./interfaces";
import { FilterTwoIcon } from "@/public/icons/FilterTwo.icon";
import { IconButtonWithoutBackground } from "@/src/styles/muiStyledGlobal";
import { SearchModal } from "../SearchModal/SearchModal";
import { SearchIcon } from "@/public/icons/Search.icon";

export const Header = ({ openSearch, setOpenBar }: PropsTwo): JSX.Element => {
	const [open, setOpen] = useState<boolean>(false);
	const [search, setSearch] = useState<boolean>(false);

	const handleOpen = () => setOpen(true);

	const handleSearchOpen = () => {
		setOpenBar(false);
		setSearch(true);
	};

	return (
		<Box
			sx={{
				display: "flex",
				justifyContent: openSearch ? "center" : "end",
				alignItems: "center",
				width: "100%",
				height: "80px",
				borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
				borderLeft: "1px solid rgba(255, 255, 255, 0.15)",
				paddingRight: "69px",
				...(openSearch
					? {
							paddingLeft: "40px",
					  }
					: {}),
			}}
		>
			{openSearch && !search && (
				<Box
					sx={{
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						gap: "14px",
						marginRight: "auto",
					}}
				>
					<Box
						sx={{
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							gap: "8px",
							"&:hover": {
								border: "1px solid #4170FF",
								backgroundColor: "rgba(255, 255, 255, 0.15)",
							},
							"&:active": {
								border: "1px solid #4170FF",
								backgroundColor: "rgba(255, 255, 255, 0.15)",
							},
							borderRadius: "4px",
							background: "rgba(255, 255, 255, 0.10)",
							paddingLeft: "18px",
						}}
					>
						<SearchIcon />
						<TextField
							variant="standard"
							placeholder="Search"
							InputProps={input}
							name="xyz123"
							id="xyz123"
							autoComplete="xyz123"
						/>
					</Box>
					<FilterButton onClick={handleSearchOpen}>
						<FilterTwoIcon />
					</FilterButton>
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
			<SearchModal search={search} setSearch={setSearch} />
			<ProfileModal open={open} setOpen={setOpen} />
		</Box>
	);
};
