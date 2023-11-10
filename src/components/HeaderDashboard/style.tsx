import InputAdornment from "@mui/material/InputAdornment";
import { SearchIcon } from "@/public/icons/Search.icon";

export const style = {
	header: {
		display: "flex",
		justifyContent: "end",
		alignItems: "center",
		width: "100%",
		height: "80px",
		borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
		borderLeft: "1px solid rgba(255, 255, 255, 0.15)",
		paddingRight: "69px",
	},
	openSearchHeader: {
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		width: "100%",
		height: "80px",
		borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
		borderLeft: "1px solid rgba(255, 255, 255, 0.15)",
		paddingRight: "69px",
		paddingLeft: "40px",
	},
	iconsWrapper: {
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		gap: "24px",
		marginRight: "69px",
	},
	wrapper: {
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		gap: "10px",
	},
	iconButton: {
		width: "24px",
		height: "24px",
		padding: "0",
	},
	searchWrapper: {
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
		gap: "14px",
		marginRight: "auto",
	},
	filterButton: {
		width: "34px",
		height: "34px",
		borderRadius: "4px",
		backgroundColor: "#4170FF",
		"&:hover": {
			backgroundColor: "#547FFF",
		},
		"&:active": {
			backgroundColor: "#4170FF",
		},
		padding: 0,
	},
	fullScreenButton: {
		width: "34px",
		height: "34px",
		borderRadius: "4px",
		backgroundColor: "#727170",
		"&:hover": {
			backgroundColor: "#898887",
		},
		"&:active": {
			backgroundColor: "#959595",
		},
		padding: 0,
	},
	input: {
		disableUnderline: true,
		sx: {
			width: "300px",
			height: "34px",
			flexShrink: 0,
			borderRadius: "4px",
			radius: "none",
			background: "rgba(255, 255, 255, 0.10)",
			fontFamily: "Montserrat",
			fontSize: "13px",
			fontWeight: "500",
			color: "#FFF",
			"& .MuiInputBase-input::placeholder": {
				fontFamily: "Montserrat",
				fontSize: "13px",
				fontWeight: "500",
				color: "#FFF",
			},
			"&:hover": {
				border: "1px solid #4170FF",
				backgroundColor: "rgba(255, 255, 255, 0.15)",
			},
			"&:acitve": {
				border: "1px solid #4170FF",
				backgroundColor: "rgba(255, 255, 255, 0.15)",
			},
		},
		startAdornment: (
			<InputAdornment position="start">
				<SearchIcon />
			</InputAdornment>
		),
	},
};
