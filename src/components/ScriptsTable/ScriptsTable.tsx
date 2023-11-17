"use client";

import { useState, useEffect } from "react";

import {
	BlueLink,
	GreenButton,
	TableCellLeft,
	TableCellRight,
	TableCellStyled,
	TableRowStyled,
	TableStyled,
	TableWrapperBox,
} from "@/src/styles/muiStyledGlobal";
import { Box, TableBody, TableContainer, TableHead } from "@mui/material";
import { titles } from "./constants";
import { Props } from "./interfaces";
import { GroupIcon } from "@/public/icons/Group.icon";
import { ArrowLeftIcon } from "@/public/icons/ArrowLeft.icon";
import { PauseIcon } from "@/public/icons/Puse.icon";
import { StopIcon } from "@/public/icons/Stop.icon";

export const ScriptsTable = ({ dataPage }: Props): JSX.Element => {
	const [scripts, setScripts] = useState(dataPage);

	useEffect(() => {
		setScripts(dataPage);
	}, [dataPage]);

	const toggleStarted = (index: number) => {
		if (scripts) {
			const updatedScripts = [...scripts];
			updatedScripts[index] = {
				...updatedScripts[index],
				strarted: !updatedScripts[index].strarted,
			};
			setScripts(updatedScripts);
		}
	};

	return (
		<TableWrapperBox>
			<TableContainer>
				<TableStyled>
					<TableHead>
						<TableRowStyled>
							<TableCellLeft>Name</TableCellLeft>
							{titles.map((item, index) => (
								<TableCellStyled key={index} align="center">
									{item}
								</TableCellStyled>
							))}
							<TableCellRight align="right"></TableCellRight>
						</TableRowStyled>
					</TableHead>
					<TableBody>
						{scripts?.map((row, index) => {
							return (
								<TableRowStyled key={index}>
									<TableCellStyled align="left">
										<Box
											sx={{
												display: "flex",
												justifyContent: "start",
												alignItems: "center",
												marginLeft: "25px",
											}}
										>
											<GroupIcon />
											<BlueLink padding="4px">{row.name}</BlueLink>
										</Box>
									</TableCellStyled>
									<TableCellStyled align="center">{row.state}</TableCellStyled>
									<TableCellStyled align="center">
										{row.startedDate}
									</TableCellStyled>
									<TableCellStyled align="center">
										{row.completedDate}
									</TableCellStyled>
									<TableCellStyled align="center">
										{row.modifiedDate}
									</TableCellStyled>
									<TableCellStyled align="center">
										{row.modifiedBy}
									</TableCellStyled>
									<TableCellStyled align="right">
										<Box
											sx={{
												display: "flex",
												justifyContent: "center",
												alignItems: "center",
												gap: "4px",
												marginRight: "10px",
												marginLeft: "100px",
											}}
										>
											{row.strarted ? (
												<Box
													sx={{
														display: "flex",
														justifyContent: "center",
														alignItems: "center",
														gap: "4px",
													}}
												>
													<GreenButton disableTouchRipple={true}>
														<PauseIcon />
													</GreenButton>
													<GreenButton disableTouchRipple={true}>
														<StopIcon />
													</GreenButton>
												</Box>
											) : (
												<GreenButton
													disableTouchRipple={true}
													onClick={() => toggleStarted(index)}
												>
													<ArrowLeftIcon />
												</GreenButton>
											)}
										</Box>
									</TableCellStyled>
								</TableRowStyled>
							);
						})}
					</TableBody>
				</TableStyled>
			</TableContainer>
		</TableWrapperBox>
	);
};
