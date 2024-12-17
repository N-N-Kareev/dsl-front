import { TextField } from "@mui/material";
import React from "react";

const ColorField = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <TextField
      type="color"
      value={value}
      onChange={onChange}
      variant="outlined"
      sx={{
        width: "32px",
        height: "32px",
        padding: "0",
        border: "1px solid white",
        borderRadius: "4px",
        outline: "none",
        "& .MuiOutlinedInput-root": {
          padding: "0",
          borderRadius: "4px",
          height: "100%",
          borderColor: "transparent",
          "&:hover": {
            borderColor: "white",
            outline: "none",
          },
          "&.Mui-focused": {
            borderColor: "white",
            boxShadow: "0 0 0 1px white",
            outline: "none",
          },
          boxSizing: "border-box",
        },
        "& input": {
          padding: "0",
          margin: "0",
          width: "32px",
          height: "32px",
          borderRadius: "4px",
          outline: "none",
          boxSizing: "border-box",
          borderColor: "transparent",
        },
        "& .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },
      }}
    />
  );
};

export default ColorField;
