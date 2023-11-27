"use client";
import { Box, Typography } from "@mui/material";
import { useState } from "react";
import { Resizable } from "re-resizable";
import { SideBarRedactor } from "@/src/components/SideBarRedactor/SideBarRedactor";
import { IconButtonWithoutBackground } from "@/src/styles/muiStyledGlobal";
import { FileIcon } from "@/public/icons/File.icon";
import { FolderIcon } from "@/public/icons/Folder.icon";
import { PlusIcon } from "@/public/icons/Plus.icon";
import { LibraryList } from "@/src/components/LibraryList/LibraryList";
import { library, otherList } from "../widget_editor/constant";

export default function Test(): JSX.Element {
	const [width, setWidth] = useState(200);
	const [height, setHeight] = useState(200);
	const [activeButton, setActiveButton] = useState<string>("Current Script");

	return (
		<Box
			sx={{
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				width: "100vw",
				// height: "100%",
				// padding: "0 40px",
				// paddingTop: "204px",
				// paddingBottom: "60px",
			}}
		>
			<Resizable
				style={{
					border: "1px solid transparent",
					background: "#ddd",
					width: width + "px",
					height: height + "px",
					zIndex: 5,
					backgroundColor: "transparent",
				}}
				size={{ width, height }}
				onResize={(event, direction, ref, d) => {
					setWidth(width + d.width);
					setHeight(height + d.height);
				}}
				minWidth={200}
				minHeight={703}
				maxWidth={460}
				maxHeight={703}
			>
				<Box
					sx={{
						width: "100%",
						height: "100%",
						display: "flex",
						flexDirection: "column",
						gap: "12px",
						borderTop: "1px solid rgba(255, 255, 255, 0.15)",
						borderRight: "1px solid rgba(255, 255, 255, 0.15)",
						marginBottom: "-10px",
						padding: "14px 0px",
						// backgroundColor: "#FF0000",
					}}
				>
					{activeButton === "Current Script" && (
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
								All unchecked elements will be skipped from loading into script
								runtime.
							</Typography>
						</Box>
					)}
					{activeButton === "Library" && <LibraryList data={library} />}
					{activeButton === "Other" && <LibraryList data={otherList} />}
				</Box>
			</Resizable>
		</Box>
	);
}
