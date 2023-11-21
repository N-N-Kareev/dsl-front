"use client";

import { Header } from "@/src/components/Header/Header";
import { SideBar } from "@/src/components/SideBar/SideBar";
import WidgetEditorSubHeader from "@/src/components/WidgetEditorSubHeader/WidgetEditorSubHeader";
import {
	ButtonStyled,
	ContentWrapper,
	IconButtonWithoutBackground,
	TitleStyled,
	WrapperBox,
} from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import { useState } from "react";
import { CloudIcon } from "@/public/icons/Cloud.icon";
import { HousesIcon } from "@/public/icons/Houses.icon";
import { FileIcon } from "@/public/icons/File.icon";
import { FolderIcon } from "@/public/icons/Folder.icon";
import { PlusIcon } from "@/public/icons/Plus.icon";
import { Typography } from "@mui/material";
import { Redactor } from "@/src/components/Redactor/Redactor";
import HtmlIcon from "@/public/icons/widgetEditor/Html.icon";
import JavascriptIcon from "@/public/icons/widgetEditor/Javascript.icon";
import CssIcon from "@/public/icons/widgetEditor/Css.icon";
import { TileWidgets } from "@/src/components/TileWidgets/TileWidgets";
import { RedactorWidgets } from "@/src/components/RedactorWidgets/RedactorWidgets";

const WidgetEditor = () => {
	const [openBar, setOpenBar] = useState<boolean>(true);
	const [displaysOption, setDisplaysOption] = useState<boolean>(false);
	const [activeButton, setActiveButton] = useState<string>("Current Script");
	const [editorMode, setEditorMode] = useState<string>("HTML");
	const [jsContent, setJsContent] = useState<string>("");
	const [cssContent, setCssContent] = useState<string>("");
	const [htmlContent, setHtmlContent] = useState<string>("");

	console.log(editorMode);
	console.log("js content", jsContent);
	console.log("css content", cssContent);
	console.log("html content", htmlContent);

	return (
		<WrapperBox>
			<SideBar openBar={openBar} setOpenBar={setOpenBar} />
			<ContentWrapper>
				<Header openSearch={true} setOpenBar={setOpenBar} />
				<WidgetEditorSubHeader
					pageName="Widgets"
					displaysOption={displaysOption}
					setDisplaysOption={setDisplaysOption}
				/>
				{displaysOption ? (
					<TileWidgets
						jsContent={jsContent}
						cssContent={cssContent}
						htmlContent={htmlContent}
						setJsContent={setJsContent}
						setCssContent={setCssContent}
						setHtmlContent={setHtmlContent}
					/>
				) : (
					<Box
						sx={{
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							margin: "0 40px 40px 40px",
							backgroundColor: "rgba(16, 22, 28, 0.5)",
							borderRadius: "6px",
							width: "calc(100% - 80px)",
							height: "100%",
						}}
					>
						<Box
							sx={{
								display: "flex",
								justifyContent: "center",
								alignItems: "center",
								width: "100%",
								height: "100%",
								paddingTop: "14px",
							}}
						>
							<Box
								sx={{
									display: "flex",
									flexDirection: "column",
									alignItems: "start",
									justifyContent: "center",
									gap: "4px",
								}}
							>
								<Box
									sx={{
										display: "flex",
										justifyContent: "center",
										alignItems: "start",
										gap: "4px",
									}}
								>
									<ButtonStyled
										onClick={() => {
											setActiveButton("Current Script");
										}}
										sx={{
											backgroundColor:
												activeButton === "Current Script"
													? "#547FFF"
													: "rgba(16, 22, 28, 1)",
										}}
									>
										<TitleStyled>Current Script</TitleStyled>
									</ButtonStyled>
									<ButtonStyled
										onClick={() => {
											setActiveButton("Library");
										}}
										sx={{
											backgroundColor:
												activeButton === "Library"
													? "#547FFF"
													: "rgba(16, 22, 28, 1)",
										}}
									>
										<CloudIcon />
										<TitleStyled>Library</TitleStyled>
									</ButtonStyled>
									<ButtonStyled
										onClick={() => {
											setActiveButton("Other");
										}}
										sx={{
											backgroundColor:
												activeButton === "Other"
													? "#547FFF"
													: "rgba(16, 22, 28, 1)",
										}}
									>
										<HousesIcon />
										<TitleStyled>Other</TitleStyled>
									</ButtonStyled>
								</Box>
								<Box
									sx={{
										width: "460px",
										height: "703px",
										display: "flex",
										flexDirection: "column",
										gap: "12px",
										borderTop: "1px solid rgba(255, 255, 255, 0.15)",
										borderRight: "1px solid rgba(255, 255, 255, 0.15)",
										marginBottom: "-10px",
										padding: "14px 22px",
									}}
								>
									{activeButton === "Curren Script" && (
										<Box
											sx={{
												display: "flex",
												flexDirection: "column",
												gap: "12px",
											}}
										>
											<Box
												sx={{
													display: "flex",
													justifyContent: "start",
													alignItems: "center",
													gap: "14px",
												}}
											>
												<IconButtonWithoutBackground>
													<FileIcon />
												</IconButtonWithoutBackground>
												<IconButtonWithoutBackground>
													<FolderIcon />
												</IconButtonWithoutBackground>
												<IconButtonWithoutBackground>
													<PlusIcon />
												</IconButtonWithoutBackground>
											</Box>
											<Typography
												sx={{
													fontFamily: "Montserrat",
													fontSize: "14px",
													fontWeight: "500",
													color: "rgba(255, 255, 255, 0.15)",
												}}
											>
												All unchecked elements will be skipped from loading into
												script runtime.
											</Typography>
										</Box>
									)}
								</Box>
							</Box>
							<Box
								sx={{
									display: "flex",
									flexDirection: "column",
									justifyContent: "center",
									alignItems: "center",
									gap: "5px",
									width: "100%",
									marginTop: "0px",
								}}
							>
								<Box
									sx={{
										display: "flex",
										justifyContent: "start",
										alignItems: "center",
										gap: "4px",
										paddingLeft: "10px",
										width: "100%",
									}}
								>
									<ButtonStyled
										sx={{
											gap: "7px",
											backgroundColor:
												editorMode === "HTML"
													? "#547FFF"
													: "rgba(16, 22, 28, 1)",
										}}
										onClick={() => setEditorMode("HTML")}
									>
										<HtmlIcon />
										<TitleStyled>HTML</TitleStyled>
									</ButtonStyled>
									<ButtonStyled
										sx={{
											gap: "7px",
											backgroundColor:
												editorMode === "JavaScript"
													? "#547FFF"
													: "rgba(16, 22, 28, 1)",
										}}
										onClick={() => setEditorMode("JavaScript")}
									>
										<JavascriptIcon />
										<TitleStyled>JavaScript</TitleStyled>
									</ButtonStyled>
									<ButtonStyled
										sx={{
											gap: "7px",
											backgroundColor:
												editorMode === "CSS"
													? "#547FFF"
													: "rgba(16, 22, 28, 1)",
										}}
										onClick={() => setEditorMode("CSS")}
									>
										<CssIcon />
										<TitleStyled>CSS</TitleStyled>
									</ButtonStyled>
									<ButtonStyled
										sx={{
											gap: "7px",
											backgroundColor:
												editorMode === "Visualization"
													? "#547FFF"
													: "rgba(16, 22, 28, 1)",
										}}
										onClick={() => setEditorMode("Visualization")}
									>
										<TitleStyled>Visualization</TitleStyled>
									</ButtonStyled>
								</Box>
								<Box
									sx={{
										width: "calc(100% - 29px)",
										height: "calc(100% - 29px)",
										borderTop: "1px solid rgba(255, 255, 255, 0.15)",
										padding: "14px",
									}}
								>
									<Box
										sx={{
											width: "100%",
											height: "calc(100% - 10px)",
											backgroundColor: "#10161C",
											borderRadius: "6px",
											marginBottom: "-50px",
											display: "flex",
											justifyContent: "center",
											alignItems: "center",
											padding: "5px 0",
										}}
									>
										{/* <Redactor openBar={openBar} /> */}
										{editorMode === "Visualization" && (
											<Box
												sx={{
													display: "flex",
													justifyContent: "center",
													alignItems: "center",
													width: "100%",
													height: "655px",
													borderRadius: "6px",
													backgroundColor: "rgba(16, 22, 28, 1)",
												}}
											>
												<Box
													dangerouslySetInnerHTML={{
														__html: `<script>${jsContent}</script><style>${cssContent}</style>${htmlContent}`,
													}}
												/>
											</Box>
										)}
										{editorMode === "HTML" && (
											<RedactorWidgets
												tile={false}
												language="html"
												openBar={openBar}
												value={htmlContent}
												setContent={setHtmlContent}
											/>
										)}
										{editorMode === "JavaScript" && (
											<RedactorWidgets
												tile={false}
												openBar={openBar}
												value={jsContent}
												language="javascript"
												setContent={setJsContent}
											/>
										)}
										{editorMode === "CSS" && (
											<RedactorWidgets
												tile={false}
												language="css"
												openBar={openBar}
												value={cssContent}
												setContent={setCssContent}
											/>
										)}
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
				)}
			</ContentWrapper>
		</WrapperBox>
	);
};

export default WidgetEditor;
