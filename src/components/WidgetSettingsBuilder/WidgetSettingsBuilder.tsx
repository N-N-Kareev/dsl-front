"use client";

import { TabMUIButton } from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React, { useState } from "react";
import WidgetSettingsBuilderCSSUI from "./WidgetSettingsBuilderCSSUI/WidgetSettingsBuilderCSSUI";
import WidgetSettingsBuilderMapping from "./WidgetSettingsBuilderMapping/WidgetSettingsBuilderMapping";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";

const WidgetSettingsBuilder = ({
  widgetTemplateDraftId,
  widgetTemplateId,
  departmentId,
}: {
  widgetTemplateDraftId: string;
  widgetTemplateId: string;
  departmentId: string;
}) => {
  const widgetTemplateConfigurations = useAppSelector(
    (state) => state.widgetTemplateConfigurations,
  );

  const widgetTemplateDraftMappings = useAppSelector(
    (state) => state.widgetTemplateDraftMappings,
  );

  const buttons = [
    // Показываем CSS UI только если sections не пустой
    ...(widgetTemplateConfigurations.sections &&
    widgetTemplateConfigurations.sections.length > 0
      ? ["CSS UI"]
      : []),
    ...(widgetTemplateDraftMappings.mappings &&
    widgetTemplateDraftMappings.mappings.length > 0
      ? ["Mapping"]
      : []),
  ];

  const [activeButton, setActiveButton] = useState(buttons[0]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        padding: "42px 40px 0 40px",
        gap: "4px",
        marginBottom: "4px",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "start",
          gap: "5px",
          height: "34px",
        }}
      >
        {buttons.map((button, index) => (
          <TabMUIButton
            key={index}
            selected={activeButton === button}
            onClick={() => setActiveButton(button)}
            sx={{
              padding: "0",
              margin: "0",
              minWidth: "180px",
              p: "0 20px",
              height: "100%",
              background: activeButton === button ? "#547FFF" : "black",
            }}
          >
            <TypographyMontserrat500
              noWrap
              sx={{ fontSize: "14px", marginRight: "15px" }}
            >
              {button}
            </TypographyMontserrat500>
          </TabMUIButton>
        ))}
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          backgroundColor: "rgba(16, 22, 28, 0.5)",
          padding: "15px 14px",
        }}
      >
        {activeButton === "CSS UI" ? (
          <WidgetSettingsBuilderCSSUI widgetTemplateId={widgetTemplateId} />
        ) : (
          <WidgetSettingsBuilderMapping
            widgetTemplateDraftId={widgetTemplateDraftId}
            widgetTemplateId={widgetTemplateId}
            departmentId={departmentId}
          />
        )}
      </Box>
    </Box>
  );
};

export default WidgetSettingsBuilder;
