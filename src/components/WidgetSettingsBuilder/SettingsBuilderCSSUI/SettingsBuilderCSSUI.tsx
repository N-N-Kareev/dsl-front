"use client";

import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import { ArrowRightIcon } from "@mui/x-date-pickers";
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { Box, IconButton } from "@mui/material";
import React, { useState, useMemo, useEffect } from "react";
import Configuration from "./Configuration/Configuration";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { Stack } from "@mui/system";
import { store } from "@/src/store/store";
import { getWidgetTemplateConfigurationsAction } from "@/src/store/actions/WidgetTemplateConfigurations/getWidgetTemplateConfigurationsAction";
import { getWidgetTemplateMappingConfigurationsAction } from "@/src/store/actions/WidgetTemplateMappingConfigurations/getWidgetTemplateMappingConfigurationsAction";

const STANDARD_COLORS = [
  "#FF5733",
  "#33FF57",
  "#3357FF",
  "#F1C40F",
  "#8E44AD",
  "#1ABC9C",
  "#E67E22",
  "#E74C3C",
  "#2ECC71",
  "#3498DB",
  "#9B59B6",
  "#F39C12",
];

const getRandomColor = (usedColors: Set<string>) => {
  const availableColors = STANDARD_COLORS.filter((c) => !usedColors.has(c));
  if (availableColors.length === 0) {
    let color;
    do {
      color = `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;
    } while (usedColors.has(color));
    return color;
  }
  const randomIndex = Math.floor(Math.random() * availableColors.length);
  return availableColors[randomIndex];
};

const SettingsBuilderCSSUI = ({
  isCSSUI,
  widgetTemplateId,
  widgetTemplateMappingId,
}: {
  isCSSUI: boolean;
  widgetTemplateId: string;
  widgetTemplateMappingId?: string;
}) => {
  useEffect(() => {
    if (widgetTemplateMappingId) {
      console.log("widgetTemplateMappingId", widgetTemplateMappingId);

      store.dispatch(
        getWidgetTemplateMappingConfigurationsAction(
          widgetTemplateId,
          "MAPPING",
          widgetTemplateMappingId,
        ),
      );
    } else {
      store.dispatch(
        getWidgetTemplateConfigurationsAction(widgetTemplateId, "UI"),
      );
    }
  }, [widgetTemplateId, widgetTemplateMappingId]);
  const widgetTemplateConfigurations = useSelector(
    (state: State) => state.widgetTemplateConfigurations,
  );

  const widgetTemplateMappingConfigurations = useSelector(
    (state: State) => state.widgetTemplateMappingConfigurations,
  );

  console.log("widgetTemplateConfigurations", widgetTemplateConfigurations);
  console.log(
    "widgetTemplateMappingConfigurations",
    widgetTemplateMappingConfigurations,
  );

  const sections =
    widgetTemplateMappingConfigurations?.sections &&
    widgetTemplateMappingConfigurations.sections.length > 0
      ? widgetTemplateMappingConfigurations.sections
      : widgetTemplateConfigurations.sections || [];

  const [openSections, setOpenSections] = useState<boolean[]>(() =>
    sections.map(() => false),
  );

  const toggleSection = (index: number) => {
    setOpenSections((prev) => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

  const inputs = useMemo(() => {
    const usedColors = new Set<string>();
    return sections.flatMap((section) =>
      section.tabs.flatMap((tab: any) =>
        tab.elements.map((element: any) => {
          const color = getRandomColor(usedColors);
          usedColors.add(color);
          return {
            name: element.name,
            value: element.value,
            color,
            id: element.id,
            type: element.type,
          };
        }),
      ),
    );
  }, [sections]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "start",
        gap: "24px",
      }}
    >
      <Box
        sx={{
          width: "350px",
          display: "flex",
          flexDirection: "column",
          borderBottomLeftRadius: "6px",
          borderBottomRightRadius: "6px",
          backgroundColor: "rgba(16, 22, 28, 0.5)",
          padding: "10px 20px",
          gap: "10px",
        }}
      >
        {sections.map((section, index) => (
          <Stack key={index}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
                alignItems: "center",
              }}
            >
              <TypographyMontserrat600
                sx={{ color: "white", fontSize: "16px" }}
              >
                {section.name}
              </TypographyMontserrat600>
              <IconButton onClick={() => toggleSection(index)}>
                {openSections[index] ? (
                  <ArrowUpIcon />
                ) : (
                  <ArrowRightIcon sx={{ color: "white" }} />
                )}
              </IconButton>
            </Box>

            {openSections[index] && (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                  mt: 1,
                }}
              >
                {section.tabs[0].elements.map((element: any) => {
                  const inputIndex = inputs.findIndex(
                    (i) => i.name === element.name,
                  );
                  const inputColor = inputs[inputIndex]?.color;
                  return (
                    <Box
                      key={element.name}
                      sx={{ display: "flex", alignItems: "center", gap: 2 }}
                    >
                      <Box
                        sx={{
                          backgroundColor: inputColor,
                          width: "24px",
                          height: "24px",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <TypographyMontserrat500
                          sx={{ fontSize: "12px", color: "black" }}
                        >
                          {inputIndex + 1}
                        </TypographyMontserrat500>
                      </Box>
                      <TypographyMontserrat500>
                        {element.name}
                      </TypographyMontserrat500>
                    </Box>
                  );
                })}
              </Box>
            )}
          </Stack>
        ))}
      </Box>

      {isCSSUI && (
        <Configuration
          inputs={inputs}
          widgetTemplateId={widgetTemplateId}
          widgetTemplateMappingId={widgetTemplateMappingId}
        />
      )}
    </Box>
  );
};

export default SettingsBuilderCSSUI;
