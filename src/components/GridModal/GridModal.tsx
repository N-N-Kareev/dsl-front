import { Box, Modal, Typography } from "@mui/material";

import { Props } from "./interfaces";

import { CrossIcon } from "@/public/icons/Cross.icon";

import { ContainerData, Title } from "./style";
import { StyledBackdrop } from "@/public/style";
import {
	BigBlueButton,
	BigGreenButton,
	BlueButton,
	NumberBox,
} from "@/src/styles/muiStyledGlobal";

export const GridModal = ({
	x,
	y,
	openGridModal,
	handleGridModal,
}: Props): JSX.Element => {
	return (
		<Modal
			open={openGridModal}
			onClose={handleGridModal}
			BackdropComponent={StyledBackdrop}
		>
			<Box
				sx={{
					position: "absolute" as "absolute",
					top: "50%",
					left: "50%",
					transform: "translate(-50%, -50%)",
					width: "480px",
					height: "501px",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					alignItems: "center",
					padding: "24px",
					border: "1px solid rgba(255, 255, 255, 0.15)",
					background: "linear-gradient(72deg, #0A0F18 0%, #373B44 100%)",
					borderRadius: "12px",
				}}
			>
				<Box
					sx={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						width: "100%",
					}}
				>
					<Typography
						sx={{
							fontFamily: "Montserrat",
							fontSize: "16px",
							fontWeight: "600",
							color: "#FFF",
						}}
					>
						Grid
					</Typography>
					<BlueButton disableTouchRipple={true} onClick={handleGridModal}>
						<CrossIcon />
					</BlueButton>
				</Box>
				<Box
					sx={{
						display: "flex",
						justifyContent: "flex-start",
						alignItems: "center",
						gap: "24px",
						width: "100%",
						marginTop: "26px",
					}}
				>
					<ContainerData>
						<Title>x</Title>
						<Title>-</Title>
						<NumberBox>{x}</NumberBox>
					</ContainerData>
					<ContainerData>
						<Title>y</Title>
						<Title>-</Title>
						<NumberBox>{y}</NumberBox>
					</ContainerData>
				</Box>
				<Box
					sx={{
						width: "100%",
						height: "339px",
						backgroundColor: "#10161C",
						borderRadius: "12px",
						margin: "14px 0",
					}}
				/>
				<Box
					sx={{
						display: "flex",
						justifyContent: "end",
						alignItems: "center",
						width: "100%",
						gap: "4px",
					}}
				>
					<BigGreenButton onClick={handleGridModal} disableTouchRipple={true}>
						Back
					</BigGreenButton>
					<BigBlueButton onClick={handleGridModal} disableTouchRipple={true}>
						Save
					</BigBlueButton>
				</Box>
			</Box>
		</Modal>
	);
};
