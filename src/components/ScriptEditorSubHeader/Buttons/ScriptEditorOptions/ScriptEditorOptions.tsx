import { MenuOpenIcon } from "@/public/icons/MenuOpen.icon";
import InfoIcon from "@/public/icons/scriptEditor/Info.icon";
import OptionsOpenIcon from "@/public/icons/scriptEditor/OptionsOpen.icon";
import { TypographyMontserrat500 } from "@/src/styles/scriptEditorStyles";
import { MenuOpen } from "@mui/icons-material";
import {
	Button,
	Box,
	FormControl,
	FormHelperText,
	Menu,
	MenuItem,
	Select,
	SelectChangeEvent,
	Icon,
} from "@mui/material";
import { width } from "@mui/system";
import { useState } from "react";

const ScriptEditorSelect = ({ marginRight }: { marginRight: string }) => {
	const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
	const open = Boolean(anchorEl);
	const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
		setAnchorEl(event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<Box sx={{ marginRight: `${marginRight}` }}>
			<Button
				id="scriptEditorOptions-btn"
				onClick={handleClick}
				aria-controls={open ? "scriptEditorOptions-menu" : undefined}
				aria-haspopup="true"
				aria-expanded={open ? "true" : undefined}
				disableTouchRipple={true}
				sx={{
					backgroundColor: "rgba(16, 22, 28)",
					height: "44px",
					width: "202px",
					alignItems: "center",
					justifyContent: "space-between",
					padding: "0 16px",
					borderRadius: "6px",
					"&:hover": {
						backgroundColor: "rgba(16, 22, 28)",
					},
					"&:active": {
						backgroundColor: "rgba(16, 22, 28)",
					},
				}}
			>
				<TypographyMontserrat500
					sx={{ textTransform: "capitalize", fontSize: "14px" }}
				>
					Info
				</TypographyMontserrat500>
				<OptionsOpenIcon />
			</Button>
			<Menu
				id="scriptEditorOptions-menu"
				anchorEl={anchorEl}
				anchorOrigin={{
					vertical: "bottom",
					horizontal: "center",
				}}
				transformOrigin={{
					vertical: "top",
					horizontal: "center",
				}}
				open={open}
				onClose={handleClose}
				MenuListProps={{ "aria-labelledby": "scriptEditorOptions-btn" }}
				sx={{
					"& .MuiPaper-root": {
						backgroundColor: "rgba(16, 22, 28)",
						width: "190px",
						borderRadius: "10px",
						border: "1px solid rgba(255, 255, 255, 0.15)",
						padding: "6px 6px",
					},
				}}
				elevation={0}
			>
				<MenuItem
					onClick={handleClose}
					sx={{
						justifyContent: "start",
						alignItems: "center",
						gap: "14px",
						padding: "8px 16px",
						"&:hover": {
							background: "#2A2B6B",
							backdropFilter: "blur(2px)",
							"&::before": {
								content: '""',
								position: "absolute",
								top: 0,
								left: 0,
								width: "8px",
								height: "100%",
								background: "#3D3AB8",
							},
						},
						"&:active": {
							background: "#2A2B6B",
							backdropFilter: "blur(2px)",
							"&::before": {
								content: '""',
								position: "absolute",
								top: 0,
								left: 0,
								width: "8px",
								height: "100%",
								background: "#3D3AB8",
							},
						},
					}}
				>
					<TypographyMontserrat500 sx={{ fontSize: "14px" }}>
						Info
					</TypographyMontserrat500>

					<InfoIcon />
				</MenuItem>
				<MenuItem
					onClick={handleClose}
					sx={{
						justifyContent: "start",
						alignItems: "center",
						gap: "14px",
						padding: "8px 16px",
						"&:hover": {
							background: "#2A2B6B",
							backdropFilter: "blur(2px)",
							"&::before": {
								content: '""',
								position: "absolute",
								top: 0,
								left: 0,
								width: "8px",
								height: "100%",
								background: "#3D3AB8",
							},
						},
						"&:active": {
							background: "#2A2B6B",
							backdropFilter: "blur(2px)",
							"&::before": {
								content: '""',
								position: "absolute",
								top: 0,
								left: 0,
								width: "8px",
								height: "100%",
								background: "#3D3AB8",
							},
						},
					}}
				>
					<TypographyMontserrat500 sx={{ fontSize: "14px" }}>
						Configuration
					</TypographyMontserrat500>
					<InfoIcon />
				</MenuItem>
				<MenuItem
					onClick={handleClose}
					sx={{
						justifyContent: "start",
						alignItems: "center",
						gap: "14px",
						padding: "8px 16px",
						"&:hover": {
							background: "#2A2B6B",
							backdropFilter: "blur(2px)",
							"&::before": {
								content: '""',
								position: "absolute",
								top: 0,
								left: 0,
								width: "8px",
								height: "100%",
								background: "#3D3AB8",
							},
						},
						"&:active": {
							background: "#2A2B6B",
							backdropFilter: "blur(2px)",
							"&::before": {
								content: '""',
								position: "absolute",
								top: 0,
								left: 0,
								width: "8px",
								height: "100%",
								background: "#3D3AB8",
							},
						},
					}}
				>
					<TypographyMontserrat500 sx={{ fontSize: "14px" }}>
						Versions
					</TypographyMontserrat500>
					<InfoIcon />
				</MenuItem>
				<MenuItem
					onClick={handleClose}
					sx={{
						justifyContent: "start",
						gap: "14px",
						padding: "8px 16px",
						"&:hover": {
							background: "#2A2B6B",
							backdropFilter: "blur(2px)",
							"&::before": {
								content: '""',
								position: "absolute",
								top: 0,
								left: 0,
								width: "8px",
								height: "100%",
								background: "#3D3AB8",
							},
						},
						"&:active": {
							background: "#2A2B6B",
							backdropFilter: "blur(2px)",
							"&::before": {
								content: '""',
								position: "absolute",
								top: 0,
								left: 0,
								width: "8px",
								height: "100%",
								background: "#3D3AB8",
							},
						},
					}}
				>
					<TypographyMontserrat500 sx={{ fontSize: "14px" }}>
						Remove
					</TypographyMontserrat500>
				</MenuItem>
			</Menu>
		</Box>
	);
};

export default ScriptEditorSelect;
