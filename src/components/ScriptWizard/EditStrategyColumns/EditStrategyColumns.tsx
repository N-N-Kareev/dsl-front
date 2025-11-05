"use client";

import { Box } from "@mui/system";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import React from "react";

const EditStrategyColumns = () => {
  return (
    <Box sx={{ color: "white", padding: "20px" }}>
      <TypographyMontserrat500 sx={{ fontSize: "16px" }}>
        Columns content goes here
      </TypographyMontserrat500>
    </Box>
  );
};

export default EditStrategyColumns;
