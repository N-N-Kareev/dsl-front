"use client";

import { Editor, useMonaco } from "@monaco-editor/react";
import { useEffect } from "react";

export const Redactor = ({ openBar }: { openBar: boolean }) => {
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
		<Editor
			// width="800px"
			width={openBar ? "calc(100vw - 930px" : "990px"}
			height="665px"
			defaultLanguage="javascript"
			theme="myCustomTheme"
			options={{
				contextmenu: false,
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
				},
				padding: { bottom: 16, top: 16 },
				overviewRulerBorder: false,
			}}
		/>
	);
};
