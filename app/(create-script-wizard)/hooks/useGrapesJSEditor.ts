// hooks/useGrapesJSEditor.ts
import { useState, useEffect } from "react";
import { Editor } from "grapesjs";

export const useGrapesJSEditor = () => {
	const [editor, setEditor] = useState<Editor | null>(null);

	useEffect(() => {
		const checkEditor = () => {
			const globalEditor = (window as any).editor as Editor;
			if (globalEditor) {
				setEditor(globalEditor);
			} else {
				setTimeout(checkEditor, 100);
			}
		};

		checkEditor();

		return () => {
			setEditor(null);
		};
	}, []);

	return editor;
};
