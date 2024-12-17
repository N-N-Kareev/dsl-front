import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React from "react";

const NumberCircle = ({
  color,
  name,
  isPosition,
  top,
  right,
  isCSSUI,
}: {
  color: string;
  name: string;
  isPosition: boolean;
  top?: string;
  right?: string;
  isCSSUI: boolean;
}) => {
  return (
    isCSSUI && (
      <Box
        sx={{
          backgroundColor: color,
          width: "14px",
          height: "14px",
          borderRadius: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: isPosition ? "absolute" : "initial",
          top: top,
          right: right,
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: "10px", color: "black" }}>
          {name}
        </TypographyMontserrat500>
      </Box>
    )
  );
};

export default NumberCircle;
