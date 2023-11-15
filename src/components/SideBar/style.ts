// import { Box, IconButton, Typography } from "@mui/material";
// import { styled } from "@mui/material/styles";

import { Box, IconButton, Typography, styled } from "@mui/material";

// import {
// 	ItemWrapperProps,
// 	Props,
// 	SubItemWrapperProps,
// 	SubSubItemWrapperProps,
// } from "./interface";

// export const TitleWrapper = styled(Box)(
// 	({ openBar }: { openBar: boolean }) => ({
// 		display: "flex",
// 		flexDirection: openBar ? "row" : "column",
// 		justifyContent: openBar ? "center" : "start",
// 		alignItems: openBar ? "center" : "start",
// 		gap: openBar ? "15px" : "8px",
// 	})
// );

// export const ItemWrapper = styled(Box)(
// 	({ isPosition1, isPosition2, isLinkActive }: ItemWrapperProps) => ({
// 		...(isPosition1 && {
// 			display: "flex",
// 			justifyContent: "space-between",
// 			alignItems: "center",
// 			height: "34px",
// 			paddingLeft: "40px",
// 		}),
// 		...(isPosition2 && {
// 			display: "flex",
// 			justifyContent: "space-between",
// 			alignItems: "center",
// 			height: "34px",
// 			paddingLeft: "70px",
// 		}),
// 		...(isLinkActive && {
// 			position: "relative",
// 			background: "rgba(42, 43, 107, 0.3)",
// 			backdropFilter: "blur(2px)",
// 			"&::before": {
// 				content: '""',
// 				position: "absolute",
// 				top: 0,
// 				left: 0,
// 				width: "8px",
// 				height: "100%",
// 				background: "rgba(42, 43, 107, 0.6)",
// 			},
// 		}),
// 	})
// );

// export const TitleWrapperTwo = styled(Box)(({}) => ({
// 	display: "flex",
// 	justifyContent: "center",
// 	alignItems: "center",
// 	gap: "10px",
// }));

export const IconButtonStyled = styled(IconButton)(({}) => ({
	width: "30px",
	height: "30px",
	padding: "0px",
}));

// export const SubItemWrapper = styled(Box)(
// 	({ isPosition22, isLinkActive2 }: SubItemWrapperProps) => ({
// 		...(isPosition22 && {
// 			display: "flex",
// 			justifyContent: "space-between",
// 			alignItems: "center",
// 			height: "34px",
// 			paddingLeft: "70px",
// 		}),
// 		...(isLinkActive2 && {
// 			position: "relative",
// 			background: "rgba(42, 43, 107, 0.3)",
// 			backdropFilter: "blur(2px)",
// 			"&::before": {
// 				content: '""',
// 				position: "absolute",
// 				top: 0,
// 				left: 0,
// 				width: "8px",
// 				height: "100%",
// 				background: "rgba(42, 43, 107, 0.6)",
// 			},
// 		}),
// 	})
// );

// export const SubSubItemWrapper = styled(Box)(
// 	({ isPosition32, isLinkActive3 }: SubSubItemWrapperProps) => ({
// 		width: "100%",
// 		...(isPosition32 && {
// 			display: "flex",
// 			justifyContent: "space-between",
// 			alignItems: "center",
// 			height: "34px",
// 			paddingLeft: "98px",
// 		}),
// 		...(isLinkActive3 && {
// 			position: "relative",
// 			background: "rgba(42, 43, 107, 0.3)",
// 			backdropFilter: "blur(2px)",
// 			"&::before": {
// 				content: '""',
// 				position: "absolute",
// 				top: 0,
// 				left: 0,
// 				width: "8px",
// 				height: "100%",
// 				background: "rgba(42, 43, 107, 0.6)",
// 			},
// 		}),
// 	})
// );

export const ClosedLink = styled(Box)(({}) => ({
	display: "flex",
	justifyContent: "const",
	alignItems: "center",
	height: "34px",
	gap: "13px",
	paddingLeft: "40px",
}));

export const Title = styled(Typography)(({}) => ({
	fontFamily: "Montserrat",
	fontSize: "16px",
	fontWeight: "400",
	color: "#FFF",
}));
