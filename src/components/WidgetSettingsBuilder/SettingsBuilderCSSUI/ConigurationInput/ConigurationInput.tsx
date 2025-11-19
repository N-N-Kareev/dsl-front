import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React from "react";

const ConigurationInput = ({
  color,
  name,
  method,
  value,
  index,
}: {
  color: string;
  name: string;
  method: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value: string | number | boolean;
  index: number;
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        alignItems: "center",
        gap: "14px",
      }}
    >
      <Box
        sx={{
          backgroundColor: color,
          width: "24px",
          height: "24px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: "12px", color: "black" }}>
          {index + 1}
        </TypographyMontserrat500>
      </Box>{" "}
      <Box
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.15)",
          padding: "6px 43px 6px 18px",
          borderRadius: "4px",
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
          {name}
        </TypographyMontserrat500>
      </Box>
      <TextFieldConfCustom
        placeholder="Enter parameter key"
        InputLabelProps={{ shrink: false, style: { height: "34px" } }}
        variant="outlined"
        inputProps={{ style: { height: "34px", padding: "0 14px" } }}
        onChange={method}
        value={value}
        sx={{ width: "300px", height: "34px" }}
      />
    </Box>
  );
};

export default ConigurationInput;
