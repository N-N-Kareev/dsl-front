import InputAdornment from "@mui/material/InputAdornment";
import { SearchIcon } from "@/public/icons/Search.icon";
import { styled } from "@mui/system";
import { Box, IconButton } from "@mui/material";
import { Props } from "./interfaces";

export const HeaderBox = styled(Box)(({ openSearch }: Props) =>
	openSearch
		? {
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				width: "100%",
				height: "80px",
				borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
				borderLeft: "1px solid rgba(255, 255, 255, 0.15)",
				paddingRight: "69px",
				paddingLeft: "40px",
		  }
		: {
				display: "flex",
				justifyContent: "end",
				alignItems: "center",
				width: "100%",
				height: "80px",
				borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
				borderLeft: "1px solid rgba(255, 255, 255, 0.15)",
				paddingRight: "69px",
		  }
);

export const input = {
	disableUnderline: true,
	autoComplete: "off",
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
};

export const FilterButton = styled(IconButton)(({}) => ({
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
}));

export const FullScreenButton = styled(IconButton)(({}) => ({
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
}));
