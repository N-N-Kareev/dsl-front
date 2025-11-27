import { updateConfigurationValueWidgetTemplateConfigurationsAction } from "@/src/store/actions/WidgetTemplateConfigurations/updateConfigurationValueWidgetTemplateConfigurationsAction";
import { store } from "@/src/store/store";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box, Stack } from "@mui/system";
import React from "react";
import { RenderField } from "./RenderField";

const ConigurationInput = ({
  color,
  name,
  method,
  value,
  index,
  el,
  widgetTemplateId,
  widgetTemplateMappingId,
}: {
  color: string;
  name: string;
  method: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value: any;
  index: number;
  el: any | null;
  widgetTemplateId: string;
  widgetTemplateMappingId?: string;
}) => {
  const handleBlur = (key: string, value: any, el: any | null) => {
    if (!el) return;
    if (widgetTemplateMappingId) {
      store.dispatch(
        updateConfigurationValueWidgetTemplateConfigurationsAction(
          widgetTemplateId,
          el.id,
          { ...el.value, [key]: value },
          widgetTemplateMappingId,
        ),
      );
    } else {
      store.dispatch(
        updateConfigurationValueWidgetTemplateConfigurationsAction(
          widgetTemplateId,
          el.id,
          { ...el.value, [key]: value },
        ),
      );
    }
  };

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
          padding: "6px 43px 6px 18px",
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

      {/* Рендерим один RenderField на el */}
      <RenderField
        key={el.id}
        type={el.type}
        keyProp={el.id}
        value={value}
        onChange={handleBlur}
        elem={el}
        inline={true}
      />
    </Stack>
  );
};

export default ConigurationInput;
