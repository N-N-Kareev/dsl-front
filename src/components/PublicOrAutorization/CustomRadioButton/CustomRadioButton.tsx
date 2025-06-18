import { Button } from "@mui/material";
import { Box } from "@mui/system";
import React from "react";

const CustomRadioButton = ({
  isActive,
  onClick,
}: {
  isActive: boolean | undefined;
  onClick: () => void;
}) => {
  return (
    <Button
      sx={{
        width: "18px",
        height: "18px",
        minWidth: 0,
        padding: 0,
        backgroundColor: "transparent",
        borderRadius: "50%",
        border: `1px solid ${
          isActive ? "rgba(65, 112, 255, 1)" : "rgba(114, 113, 112, 1)"
        }`,
      }}
      onClick={onClick}
      disabled={isActive}
    >
      {isActive && (
        <Box
          sx={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: "rgba(65, 112, 255, 1)",
          }}
        />
      )}
    </Button>
  );
};

export default CustomRadioButton;
