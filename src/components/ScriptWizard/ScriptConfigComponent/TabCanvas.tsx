"use client";

import React, { useEffect, useRef } from "react";
import grapesjs, { Editor } from "grapesjs";

interface Props {
  tabId: string;
  isActive: boolean;
  onSelect: (metadata: Record<string, any>, value: Record<string, any>) => void;
}

export const TabCanvas: React.FC<Props> = ({ tabId, isActive, onSelect }) => {
  const editorRef = useRef<Editor | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive || !containerRef.current) return;

    // Инициализация GrapesJS
    const editor = grapesjs.init({
      container: containerRef.current,
      height: "300px",
      fromElement: false,
      storageManager: false,
      components: [],
      styleManager: { sectors: [] },
      dragMode: "absolute",
    });

    editorRef.current = editor;

    // Выбор компонента → прокидываем в сайдбар
    editor.on("component:selected", (component: any) => {
      const meta = component.getAttributes()["data-meta"];
      const value = component.getAttributes()["data-value"];
      onSelect(meta ? JSON.parse(meta) : {}, value ? JSON.parse(value) : {});
    });

    return () => {
      editor.destroy();
      editorRef.current = null;
    };
  }, [isActive, onSelect]);

  return <div ref={containerRef} style={{ width: "100%", minHeight: 300 }} />;
};
