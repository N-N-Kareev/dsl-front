import React from "react";
import { Stack } from "@mui/material";
import { DataWidgets } from "./SidebarComponents/SidebarWidgets";

interface SidebarWrapperProps {
  itemId: string | null;
  onClose: () => void;
  isOpen: boolean;
  children?: React.ReactNode;
}

export const SidebarWrapper: React.FC<SidebarWrapperProps> = ({
  itemId,
  onClose,
  isOpen,
  children,
}) => {
  if (!isOpen) return null;

  return (
    <Stack
      className="fixed top-0 h-full w-96 p-4 shadow-lg"
      sx={{
        backgroundColor: "#10161C",
        marginTop: "6vh",
        maxWidth: 320,
      }}
    >
      {children}

      <DataWidgets itemId={itemId} onClose={onClose} isOpen={isOpen} />
    </Stack>
  );
};
