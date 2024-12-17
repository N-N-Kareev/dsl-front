import { MenuItem, Select, SelectChangeEvent } from "@mui/material";
import React from "react";

const CustomSelect = ({
  value,
  onChange,
  items,
}: {
  value: string;
  onChange: (event: SelectChangeEvent<string>) => void;
  items: string[];
}) => {
  return (
    <Select
      value={value}
      onChange={onChange}
      sx={{
        color: "white",
        width: "180px",
        height: "34px",
        backgroundColor: "rgba(255, 255, 255, 0.15)",
        border: "none",
        "& .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },
        "& .MuiOutlinedInput-root": {
          border: "none",
        },
        "& .MuiSvgIcon-root": {
          color: "white",
        },
        "&:hover .MuiOutlinedInput-notchedOutline, &:focus .MuiOutlinedInput-notchedOutline":
          {
            borderColor: "transparent",
          },
      }}
      MenuProps={{
        PaperProps: {
          sx: {
            backgroundColor: "black",
            color: "white",
            borderRadius: "10px",
            border: "1px solid rgba(255, 255, 255, 0.15)",
          },
        },
      }}
    >
      {items.map((item, index) => (
        <MenuItem key={index} value={item}>
          {item}
        </MenuItem>
      ))}
    </Select>
  );
};

export default CustomSelect;
