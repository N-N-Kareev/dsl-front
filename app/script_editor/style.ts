import { Button, Typography, styled } from "@mui/material";

export const ButtonStyled = styled(Button)(({}) => ({
	gap: "4px",
	width: "150px",
	height: "34px",
	borderRadius: "6px 6px 0px 0px",
	"&:hover": {
		backgroundColor: "#547FFF",
	},
	"&:active": {
		backgroundColor: "#547FFF",
	},
}));

export const TitleStyled = styled(Typography)(({}) => ({
	fontFamily: "Montserrat",
	fontSize: "14px",
	fontWeight: "500",
	color: "white",
	textTransform: "capitalize",
}));
