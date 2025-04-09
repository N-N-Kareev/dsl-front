"use client"; // Добавляем директиву
import React, { createContext, useContext, useState } from "react";

interface DragContextType {
  dragOverWidgetId: string | null;
  setDragOverWidgetId: (id: string | null) => void;
}

const DragContext = createContext<DragContextType | undefined>(undefined);

export const DragProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [dragOverWidgetId, setDragOverWidgetId] = useState<string | null>(null);

  return (
    <DragContext.Provider value={{ dragOverWidgetId, setDragOverWidgetId }}>
      {children}
    </DragContext.Provider>
  );
};

export const useDragContext = () => {
  const context = useContext(DragContext);
  if (!context) {
    throw new Error("useDragContext must be used within a DragProvider");
  }
  return context;
};
