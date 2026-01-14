import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box, Stack } from "@mui/system";
import React from "react";
import ConigurationInput from "../ConigurationInput/ConigurationInput";

const Configuration = ({
  inputs,
  widgetTemplateMappingDraftId,
}: {
  inputs: {
    name: string;
    color: string;
    method: (e: React.ChangeEvent<HTMLInputElement>) => void;
    value: string | number | boolean;
    element: any;
  }[];
  widgetTemplateMappingDraftId?: string;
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
            el={input}
            index={index}
            widgetTemplateMappingDraftId={widgetTemplateMappingDraftId}
          />
        ))}
      </Stack>
    </Box>
  );
};

export default Configuration;
