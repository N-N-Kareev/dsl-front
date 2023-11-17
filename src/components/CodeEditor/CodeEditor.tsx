"use client";

import { Editor, useMonaco } from "@monaco-editor/react";
import { useEffect } from "react";

import "../../../app/globals.css";
import { Box } from "@mui/material";

export const CodeEditor = ({
	defaultValue,
	fullPage,
	openBar,
}: {
	defaultValue: string;
	fullPage: boolean;
	openBar: boolean;
}) => {
	const monaco = useMonaco();

	useEffect(() => {
		if (monaco) {
			monaco.editor.defineTheme("myCustomTheme", {
				base: "vs-dark",
				inherit: true,
				rules: [
					{ token: "keyword", foreground: "#4170FF" },
					{ token: "string", foreground: "#FF6A3E" },
					{ token: "comment", foreground: "#828282" },
					{ token: "annotation", foreground: "#FF0000" },
					{ token: "number", foreground: "#FABF52" },
				],
				colors: {
					"editor.background": "#10161C",
					"editor.foreground": "#FFFFFF",
				},
			});

			monaco.editor.setTheme("myCustomTheme");
		}
	}, [monaco]);

	return (
		<Box
			sx={{
				width: openBar
					? fullPage
						? "calc(100vw - 350px)"
						: "852px"
					: fullPage
					? "100%"
					: "852px",
				height: "200px",
				display: "flex",
				justifyContent: "center",
				alignItems: "center",
				borderRadius: "6px",
				backgroundColor: "#10161C",
			}}
		>
			<Editor
				height="176px"
				defaultValue={defaultValue}
				defaultLanguage="javascript"
				theme="myCustomTheme"
				options={{
					fontSize: 14,
					fontWeight: "500",
					fontFamily: "Montserrat",
					lineHeight: 30,
					contextmenu: false,
					readOnly: true,
					matchBrackets: "never",
					renderLineHighlight: "none",
					selectOnLineNumbers: false,
					showFoldingControls: "never",
					tabSize: 12,
					colorDecorators: true,
					glyphMargin: false,
					minimap: { enabled: false },
					selectionHighlight: false,
					overviewRulerLanes: 0,
					hideCursorInOverviewRuler: true,
					scrollbar: {
						vertical: "hidden",
						handleMouseWheel: false,
					},
					overviewRulerBorder: false,
				}}
			/>
		</Box>
	);
};
