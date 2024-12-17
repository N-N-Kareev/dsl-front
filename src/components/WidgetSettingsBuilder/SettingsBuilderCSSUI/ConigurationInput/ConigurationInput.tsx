import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React from "react";
import NumberCircle from "../NumberCircle/NumberCircle";

const ConigurationInput = ({
  color,
  name,
  method,
  value,
}: {
  color: string;
  name: string;
  method: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value: string | number | boolean;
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
      <NumberCircle name={name} color={color} isPosition={false} isCSSUI />
      <Box
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.15)",
          padding: "6px 43px 6px 18px",
          borderRadius: "4px",
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
          Value {name}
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
