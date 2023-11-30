"use client";
import { Box, Checkbox, Typography } from "@mui/material";
import { useState } from "react";
import { Resizable } from "re-resizable";
import { SideBarRedactor } from "@/src/components/SideBarRedactor/SideBarRedactor";
import { IconButtonWithoutBackground } from "@/src/styles/muiStyledGlobal";
import { FileIcon } from "@/public/icons/File.icon";
import { FolderIcon } from "@/public/icons/Folder.icon";
import { PlusIcon } from "@/public/icons/Plus.icon";
import { LibraryList } from "@/src/components/LibraryList/LibraryList";
import { library, otherList } from "../widget_editor/constant";
import {
	CheckBoxOutlineBlankTwoTone,
	CheckBoxTwoTone,
} from "@mui/icons-material";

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
			<Checkbox
				icon={<CheckBoxOutlineBlankTwoTone sx={{ color: "white" }} />}
				checkedIcon={<CheckBoxTwoTone sx={{ color: "white" }} />}
			/>
		</Box>
	);
}
