"use client";

import Editor, { useMonaco } from "@monaco-editor/react";
import { useEffect } from "react";

export const CodeEditor = ({ defaultValue }: { defaultValue: string }) => {
	const monaco = useMonaco();

	useEffect(() => {
		if (monaco) {
			monaco.editor.defineTheme("myCustomTheme", {
				base: "vs-dark",
				inherit: true,
				rules: [
					{ background: "#10161C", token: "" },
					// Другие пользовательские правила стиля...
				],
				colors: {
					"editor.background": "#10161C",
					// Другие пользовательские цвета...
				},
			});

			monaco.editor.setTheme("myCustomTheme");
		}
	}, [monaco]);

	return <Editor width="852px" height="208px" defaultValue={defaultValue} />;
};
