// "use client";

// import { useEffect, useState } from "react";

// import { Box, Button, Typography } from "@mui/material";

// import { openSideBar } from "./constants";

// import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
// import { MenuOpenIcon } from "@/public/icons/MenuOpen.icon";
// import { ArrowRightIcon } from "@/public/icons/ArrowRight.icon";

// import {
// 	ClosedLink,
// 	IconButtonStyled,
// 	ItemWrapper,
// 	SubItemWrapper,
// 	SubSubItemWrapper,
// 	Title,
// 	TitleWrapper,
// 	TitleWrapperTwo,
// } from "./style";
// import css from "./SideBar.module.css";
// import { useRouter } from "next/navigation";
// import { PropsTwo } from "./interface";

// export const SideBar = ({ openBar, setOpenBar }: PropsTwo): JSX.Element => {
// 	const [url, setUrl] = useState<string>("");
// 	const [subMenuOpen, setSubMenuOpen] = useState<boolean>(true);
// 	const [subSubMenuOpen, setSubSubMenuOpen] = useState<number[] | null>([1]);

// 	const router = useRouter();

// 	useEffect(() => {
// 		const link = window.location.pathname;
// 		setUrl(link);
// 	}, []);

// 	const toggleSubMenu = () => {
// 		setSubMenuOpen(!subMenuOpen);
// 	};

// 	const toggleSubSubMenu = (index: number) => {
// 		setSubSubMenuOpen((prevSubSubMenuOpen) => {
// 			if (
// 				prevSubSubMenuOpen &&
// 				prevSubSubMenuOpen.find((item) => item === index)
// 			) {
// 				return prevSubSubMenuOpen.filter((item) => item !== index);
// 			} else if (prevSubSubMenuOpen) {
// 				return [...prevSubSubMenuOpen, index];
// 			} else {
// 				return [index];
// 			}
// 		});
// 	};

// 	return (
// 		<Box
// 			sx={{
// 				display: "flex",
// 				flexDirection: "column",
// 				width: openBar ? "310px" : "120px",
// 				height: "100vh",
// 			}}
// 		>
// 			<Box
// 				sx={{
// 					display: "flex",
// 					justifyContent: "space-between",
// 					alignItems: "center",
// 					padding: "40.52px 5px 47.16px 30px",
// 					width: "271px",
// 				}}
// 			>
// 				<TitleWrapper openBar={openBar}>
// 					<Typography
// 						sx={{
// 							fontFamily: "Montserrat",
// 							fontSize: "16px",
// 							fontWeght: "500",
// 							color: "#FFF",
// 						}}
// 					>
// 						DSL
// 					</Typography>
// 					<Box
// 						sx={{
// 							display: "flex",
// 							justifyContent: "center",
// 							alignItems: "center",
// 							width: "67px",
// 							height: "19.122px",
// 							backgroundColor: "#4170FF",
// 						}}
// 					>
// 						<Typography
// 							sx={{
// 								fontFamily: "Montserrat",
// 								fontSize: "16px",
// 								fontWeight: "400",
// 							}}
// 						>
// 							PANEL
// 						</Typography>
// 					</Box>
// 				</TitleWrapper>
// 				{openBar && (
// 					<IconButtonStyled
// 						onClick={() => {
// 							setOpenBar(!openBar);
// 						}}
// 						disableTouchRipple={true}
// 					>
// 						<MenuOpenIcon />
// 					</IconButtonStyled>
// 				)}
// 			</Box>
// 			<Box
// 				sx={{
// 					display: "flex",
// 					flexDirection: "column",
// 					overflowX: "hidden",
// 					overflowY: "auto",
// 					"&::-webkit-scrollbar": {
// 						display: "none",
// 					},
// 				}}
// 			>
// 				{openSideBar.map((item, index) => {
// 					const isLinkActive = item.path === url;
// 					const isPosition1 = item.position === 1;
// 					const isPosition2 = item.position === 2;
// 					const isPosition3 = item.position === 3;
// 					const shouldRender =
// 						!!openBar && !!(isPosition1 || isPosition2 || isPosition3);

// 					return shouldRender ? (
// 						<Box key={index}>
// 							<ItemWrapper
// 								isPosition1={isPosition1}
// 								isPosition2={isPosition2}
// 								isLinkActive={isLinkActive}
// 							>
// 								<TitleWrapperTwo>
// 									{item.icon}
// 									<Title>{item.title}</Title>
// 								</TitleWrapperTwo>
// 								{item.subMenu && (
// 									<IconButtonStyled
// 										onClick={toggleSubMenu}
// 										disableTouchRipple={true}
// 									>
// 										{subMenuOpen ? <ArrowUpIcon /> : <ArrowRightIcon />}
// 									</IconButtonStyled>
// 								)}
// 							</ItemWrapper>
// 							<Box>
// 								{item.subMenu && subMenuOpen && (
// 									<Box>
// 										{item.subMenu.map((subItem, subIndex) => {
// 											const isLinkActive2 = subItem.path === url;
// 											const isPosition22 = subItem.position === 2;
// 											return (
// 												<Box key={subIndex}>
// 													<SubItemWrapper
// 														isLinkActive2={isLinkActive2}
// 														isPosition22={isPosition22}
// 													>
// 														<TitleWrapperTwo>
// 															{subItem.icon}
// 															<Title>{subItem.title}</Title>
// 														</TitleWrapperTwo>
// 														{subItem.subMenu && (
// 															<IconButtonStyled
// 																onClick={() => {
// 																	toggleSubSubMenu(subIndex);
// 																}}
// 																disableTouchRipple={true}
// 															>
// 																{subSubMenuOpen?.find(
// 																	(elm) => elm === subIndex
// 																) ? (
// 																	<ArrowUpIcon />
// 																) : (
// 																	<ArrowRightIcon />
// 																)}
// 															</IconButtonStyled>
// 														)}
// 													</SubItemWrapper>
// 													{subItem.subMenu &&
// 														subSubMenuOpen?.find((elm) => elm === subIndex) && (
// 															<Box>
// 																{subItem.subMenu.map(
// 																	(subSubItem, subSubIndex) => {
// 																		const isLinkActive3 =
// 																			subSubItem.path === url;
// 																		const isPosition32 =
// 																			subSubItem.position === 3;
// 																		return (
// 																			<Button
// 																				sx={{
// 																					padding: "0",
// 																					"&:hover": {
// 																						backgroundColor: "transparent",
// 																					},
// 																					"&:active": {
// 																						backgroundColor: "transparent",
// 																					},
// 																					textTransform: "capitalize",
// 																					width: "100%",
// 																				}}
// 																				key={subSubIndex}
// 																				disableTouchRipple={true}
// 																				onClick={() => {
// 																					router.push(subSubItem.path);
// 																				}}
// 																			>
// 																				<SubSubItemWrapper
// 																					isLinkActive3={isLinkActive3}
// 																					isPosition32={isPosition32}
// 																				>
// 																					<TitleWrapperTwo>
// 																						{subSubItem.icon}
// 																						<Title>{subSubItem.title}</Title>
// 																					</TitleWrapperTwo>
// 																				</SubSubItemWrapper>
// 																			</Button>
// 																		);
// 																	}
// 																)}
// 															</Box>
// 														)}
// 												</Box>
// 											);
// 										})}
// 									</Box>
// 								)}
// 							</Box>
// 						</Box>
// 					) : (
// 						<Box>
// 							<ClosedLink key={index}>
// 								<IconButtonStyled
// 									onClick={() => {
// 										setOpenBar(!openBar);
// 									}}
// 									disableTouchRipple={true}
// 								>
// 									{item.icon}
// 								</IconButtonStyled>
// 								{item.subMenu && (
// 									<IconButtonStyled
// 										onClick={toggleSubMenu}
// 										disableTouchRipple={true}
// 									>
// 										{subMenuOpen ? <ArrowUpIcon /> : <ArrowRightIcon />}
// 									</IconButtonStyled>
// 								)}
// 							</ClosedLink>
// 							<Box>
// 								{item.subMenu && subMenuOpen && (
// 									<Box>
// 										{item.subMenu.map((subItem, subIndex) => {
// 											return (
// 												<Box key={subIndex}>
// 													<ClosedLink key={subIndex}>
// 														<IconButtonStyled
// 															onClick={() => {
// 																setOpenBar(!openBar);
// 															}}
// 															disableTouchRipple={true}
// 														>
// 															{subItem.icon}
// 														</IconButtonStyled>
// 														{subItem.subMenu && (
// 															<IconButtonStyled
// 																onClick={() => {
// 																	toggleSubSubMenu(subIndex);
// 																}}
// 																disableTouchRipple={true}
// 															>
// 																{subSubMenuOpen?.find(
// 																	(elm) => elm === subIndex
// 																) ? (
// 																	<ArrowUpIcon />
// 																) : (
// 																	<ArrowRightIcon />
// 																)}
// 															</IconButtonStyled>
// 														)}
// 													</ClosedLink>
// 													{subItem.subMenu &&
// 														subSubMenuOpen?.find((elm) => elm === subIndex) && (
// 															<Box>
// 																{subItem.subMenu.map(
// 																	(subSubItem, subSubIndex) => {
// 																		return (
// 																			<ClosedLink key={subSubIndex}>
// 																				<IconButtonStyled
// 																					onClick={() => {
// 																						setOpenBar(!openBar);
// 																					}}
// 																					disableTouchRipple={true}
// 																				>
// 																					{subSubItem.icon}
// 																				</IconButtonStyled>
// 																			</ClosedLink>
// 																		);
// 																	}
// 																)}
// 															</Box>
// 														)}
// 												</Box>
// 											);
// 										})}
// 									</Box>
// 								)}
// 							</Box>
// 						</Box>
// 					);
// 				})}
// 			</Box>
// 		</Box>
// 	);
// };

"use client";

import { useEffect, useState } from "react";

import { Box, Button, Typography } from "@mui/material";

import { openSideBar } from "./constants";

import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { MenuOpenIcon } from "@/public/icons/MenuOpen.icon";
import { ArrowRightIcon } from "@/public/icons/ArrowRight.icon";

import { ClosedLink, IconButtonStyled, Title } from "./style";
import { PropsTwo } from "./interface";
import { useRouter } from "next/navigation";

export const SideBar = ({ openBar, setOpenBar }: PropsTwo): JSX.Element => {
	const [url, setUrl] = useState<string>("");
	const [subMenuOpen, setSubMenuOpen] = useState<boolean>(true);
	const [subSubMenuOpen, setSubSubMenuOpen] = useState<number[] | null>([1]);

	const router = useRouter();

	useEffect(() => {
		const link = window.location.pathname;
		setUrl(link);
	}, []);

	const toggleSubMenu = () => {
		setSubMenuOpen(!subMenuOpen);
	};

	const toggleSubSubMenu = (index: number) => {
		setSubSubMenuOpen((prevSubSubMenuOpen) => {
			if (
				prevSubSubMenuOpen &&
				prevSubSubMenuOpen.find((item) => item === index)
			) {
				return prevSubSubMenuOpen.filter((item) => item !== index);
			} else if (prevSubSubMenuOpen) {
				return [...prevSubSubMenuOpen, index];
			} else {
				return [index];
			}
		});
	};

	return (
		<Box
			sx={{
				display: "flex",
				flexDirection: "column",
				width: openBar ? "310px" : "120px",
				height: "100vh",
			}}
		>
			<Box
				sx={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					padding: "40.52px 5px 47.16px 30px",
					width: "271px",
				}}
			>
				<Box
					sx={{
						display: "flex",
						flexDirection: openBar ? "row" : "column",
						justifyContent: "center",
						alignItems: openBar ? "center" : "start",
						gap: openBar ? "15px" : "8px",
					}}
				>
					<Typography
						sx={{
							fontFamily: "Montserrat",
							fontSize: "16px",
							fontWeght: "500",
							color: "#FFF",
						}}
					>
						DSL
					</Typography>
					<Box
						sx={{
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							width: "67px",
							height: "19.122px",
							backgroundColor: "#4170FF",
						}}
					>
						<Typography
							sx={{
								fontFamily: "Montserrat",
								fontSize: "16px",
								fontWeight: "400",
							}}
						>
							PANEL
						</Typography>
					</Box>
				</Box>
				{openBar && (
					<IconButtonStyled
						onClick={() => {
							setOpenBar(!openBar);
						}}
						disableTouchRipple={true}
					>
						<MenuOpenIcon />
					</IconButtonStyled>
				)}
			</Box>
			<Box
				sx={{
					display: "flex",
					flexDirection: "column",
					overflowX: "hidden",
					overflowY: "auto",
					"&::-webkit-scrollbar": {
						display: "none",
					},
				}}
			>
				{openSideBar.map((item, index) => {
					const isLinkActive = item.path === url;
					const isPosition1 = item.position === 1;
					const isPosition2 = item.position === 2;
					const isPosition3 = item.position === 3;
					const shouldRender =
						openBar && (isPosition1 || isPosition2 || isPosition3);

					return shouldRender ? (
						<Box key={index}>
							<Box
								sx={{
									...(isPosition1 && {
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										height: "34px",
										paddingLeft: "40px",
									}),
									...(isPosition2 && {
										display: "flex",
										justifyContent: "space-between",
										alignItems: "center",
										height: "34px",
										paddingLeft: "70px",
									}),
									...(isLinkActive && {
										position: "relative",
										background: "rgba(42, 43, 107, 0.3)",
										backdropFilter: "blur(2px)",
										"&::before": {
											content: '""',
											position: "absolute",
											top: 0,
											left: 0,
											width: "8px",
											height: "100%",
											background: "rgba(42, 43, 107, 0.6)",
										},
									}),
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
									{item.icon}
									<Title>{item.title}</Title>
								</Box>
								{item.subMenu && (
									<IconButtonStyled
										onClick={toggleSubMenu}
										disableTouchRipple={true}
									>
										{subMenuOpen ? <ArrowUpIcon /> : <ArrowRightIcon />}
									</IconButtonStyled>
								)}
							</Box>
							<Box>
								{item.subMenu && subMenuOpen && (
									<Box>
										{item.subMenu.map((subItem, subIndex) => {
											const isLinkActive2 = subItem.path === url;
											const isPosition22 = subItem.position === 2;
											return (
												<Box key={subIndex}>
													<Box
														sx={{
															...(isPosition22 && {
																display: "flex",
																justifyContent: "space-between",
																alignItems: "center",
																height: "34px",
																paddingLeft: "70px",
															}),
															...(isLinkActive2 && {
																display: "flex",
																justifyContent: "space-between",
																alignItems: "center",
																height: "34px",
																paddingLeft: "98px",
															}),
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
															{subItem.icon}
															<Title>{subItem.title}</Title>
														</Box>
														{subItem.subMenu && (
															<IconButtonStyled
																onClick={() => {
																	toggleSubSubMenu(subIndex);
																}}
																disableTouchRipple={true}
															>
																{subSubMenuOpen?.find(
																	(elm) => elm === subIndex
																) ? (
																	<ArrowUpIcon />
																) : (
																	<ArrowRightIcon />
																)}
															</IconButtonStyled>
														)}
													</Box>
													{subItem.subMenu &&
														subSubMenuOpen?.find((elm) => elm === subIndex) && (
															<Box>
																{subItem.subMenu.map(
																	(subSubItem, subSubIndex) => {
																		const isLinkActive3 =
																			subSubItem.path === url;
																		const isPosition32 =
																			subSubItem.position === 3;
																		return (
																			<Button
																				sx={{
																					padding: "0",
																					"&:hover": {
																						backgroundColor: "transparent",
																					},
																					"&:active": {
																						backgroundColor: "transparent",
																					},
																					textTransform: "capitalize",
																					width: "100%",
																				}}
																				key={subSubIndex}
																				disableTouchRipple={true}
																				onClick={() => {
																					router.push(subSubItem.path);
																				}}
																			>
																				<Box
																					sx={{
																						...(isPosition32 && {
																							display: "flex",
																							justifyContent: "space-between",
																							alignItems: "center",
																							height: "34px",
																							paddingLeft: "98px",
																						}),
																						...(isLinkActive3 && {
																							position: "relative",
																							background:
																								"rgba(42, 43, 107, 0.3)",
																							backdropFilter: "blur(2px)",
																							"&::before": {
																								content: '""',
																								position: "absolute",
																								top: 0,
																								left: "0",
																								width: "8px",
																								height: "100%",
																								background:
																									"rgba(42, 43, 107, 0.6)",
																							},
																						}),
																						width: "100%",
																					}}
																					key={subSubIndex}
																				>
																					<Box
																						sx={{
																							display: "flex",
																							justifyContent: "center",
																							alignItems: "center",
																							gap: "10px",
																						}}
																					>
																						{subSubItem.icon}
																						<Title>{subSubItem.title}</Title>
																					</Box>
																				</Box>
																			</Button>
																		);
																	}
																)}
															</Box>
														)}
												</Box>
											);
										})}
									</Box>
								)}
							</Box>
						</Box>
					) : (
						<Box key={index}>
							<ClosedLink>
								<IconButtonStyled
									onClick={() => {
										setOpenBar(!openBar);
									}}
									disableTouchRipple={true}
								>
									{item.icon}
								</IconButtonStyled>
								{item.subMenu && (
									<IconButtonStyled
										onClick={toggleSubMenu}
										disableTouchRipple={true}
									>
										{subMenuOpen ? <ArrowUpIcon /> : <ArrowRightIcon />}
									</IconButtonStyled>
								)}
							</ClosedLink>
							<Box>
								{item.subMenu && subMenuOpen && (
									<Box>
										{item.subMenu.map((subItem, subIndex) => {
											return (
												<Box key={subIndex}>
													<ClosedLink key={subIndex}>
														<IconButtonStyled
															onClick={() => {
																setOpenBar(!openBar);
															}}
															disableTouchRipple={true}
														>
															{subItem.icon}
														</IconButtonStyled>
														{subItem.subMenu && (
															<IconButtonStyled
																onClick={() => {
																	toggleSubSubMenu(subIndex);
																}}
																disableTouchRipple={true}
															>
																{subSubMenuOpen?.find(
																	(elm) => elm === subIndex
																) ? (
																	<ArrowUpIcon />
																) : (
																	<ArrowRightIcon />
																)}
															</IconButtonStyled>
														)}
													</ClosedLink>
													{subItem.subMenu &&
														subSubMenuOpen?.find((elm) => elm === subIndex) && (
															<Box>
																{subItem.subMenu.map(
																	(subSubItem, subSubIndex) => {
																		return (
																			<ClosedLink key={subSubIndex}>
																				<IconButtonStyled
																					onClick={() => {
																						setOpenBar(!openBar);
																					}}
																					disableTouchRipple={true}
																				>
																					{subSubItem.icon}
																				</IconButtonStyled>
																			</ClosedLink>
																		);
																	}
																)}
															</Box>
														)}
												</Box>
											);
										})}
									</Box>
								)}
							</Box>
						</Box>
					);
				})}
			</Box>
		</Box>
	);
};
