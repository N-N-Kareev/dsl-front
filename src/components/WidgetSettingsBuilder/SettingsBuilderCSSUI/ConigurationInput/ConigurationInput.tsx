import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box, Stack } from "@mui/system";
import React from "react";
import { RenderField } from "./RenderField";

const ConigurationInput = ({
  color,
  name,
  value,
  index,
  el,
  widgetTemplateMappingDraftId,
}: {
  color: string;
  name: string;
  value: any;
  index: number;
  el: any | null;
  widgetTemplateMappingDraftId?: string;
}) => {
  if (!el) return null;

  return (
    <Stack
      direction="row"
      justifyContent="start"
      alignItems="center"
      gap="14px"
      flexWrap="nowrap"
    >
      <Box
        sx={{
          backgroundColor: color,
          width: "24px",
          height: "24px",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <TypographyMontserrat500 sx={{ fontSize: "12px", color: "black" }}>
          {index + 1}
        </TypographyMontserrat500>
      </Box>
      <Box
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.15)",
          padding: "10px 43px 10px 18px",
          borderRadius: "4px",
          flexShrink: 0,
        }}
      >
        <TypographyMontserrat500
          sx={{ fontSize: "14px", whiteSpace: "nowrap" }}
        >
          {name}
        </TypographyMontserrat500>
      </Box>
      <RenderField
        key={el.id}
        type={el.type}
        value={value}
        elem={el.element}
        widgetTemplateMappingDraftId={widgetTemplateMappingDraftId}
      />
    </Stack>
  );
};

export default ConigurationInput;
