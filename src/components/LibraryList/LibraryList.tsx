"use client";

import { Arr } from "@/app/widget_editor/interface";
import { ArrowRightIcon } from "@/public/icons/ArrowRight.icon";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import {
	IconButtonWithoutBackground,
	TitleStyled,
} from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/material";
import { useState } from "react";

export const LibraryList = ({ data }: { data: Arr[] }): JSX.Element => {
	const [openItems, setOpenItems] = useState<number[]>([]);
	const [openSubItems, setOpenSubItems] = useState<number[]>([]);

	return (
		<Box
			sx={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				width: "100%",
				padding: "14px 22px",
				gap: "10px",
			}}
		>
			{data.map((item, index) => (
				<Box
					sx={{
						display: "flex",
						flexDirection: "column",
						justifyContent: "center",
						alignItems: "center",
						width: "100%",
						gap: "10px",
					}}
					key={index}
				>
					<Box
						sx={{
							display: "flex",
							justifyContent: "start",
							alignItems: "center",
							width: "100%",
						}}
					>
						<IconButtonWithoutBackground
							onClick={() => {
								if (openItems.includes(index)) {
									const open = openItems.filter((i) => i !== index);
									setOpenItems(open);
								} else {
									const open = [...openItems, index];
									setOpenItems(open);
								}
							}}
						>
							{openItems.includes(index) ? <ArrowUpIcon /> : <ArrowRightIcon />}
						</IconButtonWithoutBackground>
						<Box
							sx={{
								display: "flex",
								justifyContent: "center",
								alignItems: "center",
								gap: "4px",
								marginLeft: "34px",
							}}
						>
							{item.icon}
							<TitleStyled>{item.title}</TitleStyled>
						</Box>
					</Box>
					{item.childrens &&
						openItems.includes(index) &&
						item.childrens.map((subItem, subIndex) => (
							<Box
								sx={{
									width: "100%",
									display: "flex",
									flexDirection: "column",
									justifyContent: "center",
									alignItems: "center",
									gap: "10px",
								}}
								key={subIndex}
							>
								<Box
									sx={{
										width: "100%",
										display: "flex",
										justifyContent: "start",
										alignItems: "center",
									}}
								>
									<Box
										sx={{
											display: "flex",
											justifyContent: "center",
											alignItems: "center",
											gap: "4px",
											marginLeft:
												subItem.childrens.length > 0 ? "32px" : "88px",
										}}
									>
										{subItem.childrens.length > 0 && (
											<IconButtonWithoutBackground
												sx={{ marginRight: "28px" }}
												onClick={() => {
													if (openSubItems.includes(subIndex)) {
														const open = openSubItems.filter(
															(i) => i !== subIndex
														);
														setOpenSubItems(open);
													} else {
														const open = [...openSubItems, subIndex];
														setOpenSubItems(open);
													}
												}}
											>
												{openSubItems.includes(subIndex) ? (
													<ArrowUpIcon />
												) : (
													<ArrowRightIcon />
												)}
											</IconButtonWithoutBackground>
										)}
										{subItem.icon}
										<TitleStyled>{subItem.title}</TitleStyled>
									</Box>
								</Box>
								{subItem.childrens.length > 0 &&
									openSubItems.includes(subIndex) &&
									subItem.childrens.map((subSubItem, subSubIndex) => (
										<Box
											key={subSubIndex}
											sx={{
												width: "100%",
												display: "flex",
												justifyContent: "center",
												alignItems: "center",
											}}
										>
											<Box
												sx={{
													display: "flex",
													justifyContent: "start",
													alignItems: "center",
													gap: "4px",
													width: "100%",
													marginLeft: "108px",
												}}
											>
												{subSubItem.icon}
												<TitleStyled>{subSubItem.title}</TitleStyled>
											</Box>
										</Box>
									))}
							</Box>
						))}
				</Box>
			))}
		</Box>
	);
};
