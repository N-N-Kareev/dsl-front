import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React from "react";
import ConigurationInput from "../ConigurationInput/ConigurationInput";

const Configuration = ({
  inputs,
}: {
  inputs: {
    name: string;
    color: string;
    method: (e: React.ChangeEvent<HTMLInputElement>) => void;
    value: string | number | boolean;
  }[];
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "start",
        alignItems: "start",
        gap: "14px",
        width: "100%",
      }}
    >
      <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
        Configuration
      </TypographyMontserrat500>
      <Box
        sx={{
          display: "flex",
          justifyContent: "start",
          alignItems: "start",
          rowGap: "14px",
          columnGap: "14px",
          flexWrap: "wrap",
          width: "100%",
        }}
      >
        {inputs.map((input, index) => (
          <ConigurationInput
            key={index}
            name={input.name}
            color={input.color}
            value={input.value}
            method={input.method}
            index={index}
          />
        ))}
      </Box>
    </Box>
  );
};

export default Configuration;
