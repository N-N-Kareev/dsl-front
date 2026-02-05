import type { Editor } from "grapesjs";

let editorInstance: Editor | null = null;

export const setEditorInstance = (editor: Editor) => {
  editorInstance = editor;
};

export const getEditorInstance = () => editorInstance;
