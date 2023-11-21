"use client";
import { TileWidgets } from "@/src/components/TileWidgets/TileWidgets";
import { Box } from "@mui/material";
import { useState } from "react";

export default function Test(): JSX.Element {
	const [jsContent, setJsContent] = useState<string>("");
	const [cssContent, setCssContent] = useState<string>("");
	const [htmlContent, setHtmlContent] = useState<string>("");

	return (
		<Box
			sx={{
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				width: "100vw",
				// height: "100%",
				// padding: "0 40px",
				paddingTop: "204px",
				// paddingBottom: "60px",
			}}
		>
			<TileWidgets
				jsContent={jsContent}
				cssContent={cssContent}
				htmlContent={htmlContent}
				setJsContent={setJsContent}
				setCssContent={setCssContent}
				setHtmlContent={setHtmlContent}
			/>
		</Box>
	);
}
