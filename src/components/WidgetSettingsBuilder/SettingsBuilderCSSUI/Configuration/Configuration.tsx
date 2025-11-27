import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box, Stack } from "@mui/system";
import React from "react";
import ConigurationInput from "../ConigurationInput/ConigurationInput";

const Configuration = ({
  inputs,
  widgetTemplateId,
  widgetTemplateMappingId,
}: {
  inputs: {
    name: string;
    color: string;
    method: (e: React.ChangeEvent<HTMLInputElement>) => void;
    value: string | number | boolean;
  }[];
  widgetTemplateId: string;
  widgetTemplateMappingId?: string;
}) => {
  console.log("inputs", inputs);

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
      <Stack
        direction="row"
        justifyContent="start"
        alignItems="start"
        gap="14px"
        flexWrap="wrap"
        width="100%"
      >
        {inputs.map((input, index) => (
          <ConigurationInput
            key={index}
            name={input.name}
            color={input.color}
            value={input.value}
            method={input.method}
            el={input}
            index={index}
            widgetTemplateId={widgetTemplateId}
            widgetTemplateMappingId={widgetTemplateMappingId}
          />
        ))}
      </Stack>
    </Box>
  );
};

export default Configuration;
