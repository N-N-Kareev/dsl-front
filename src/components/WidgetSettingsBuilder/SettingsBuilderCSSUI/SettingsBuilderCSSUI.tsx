"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Box, CircularProgress, IconButton, Skeleton } from "@mui/material";
import { Stack } from "@mui/system";
import { useSelector } from "react-redux";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import ArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { State } from "@/src/store/initialState";
import { store } from "@/src/store/store";
import { getWidgetTemplateDraftConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftConfigurations/getWidgetTemplateDraftConfigurationsAction";
import { getWidgetTemplateDraftMappingConfigurationsAction } from "@/src/store/actions/WidgetTemplateDraftMappingConfigurations/getWidgetTemplateDraftMappingConfigurationsAction";

import Configuration from "./Configuration/Configuration";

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
  const available = STANDARD_COLORS.filter((c) => !usedColors.has(c));
  if (!available.length) {
    let color;
    do {
      color = `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;
    } while (usedColors.has(color));
    return color;
  }
  return available[Math.floor(Math.random() * available.length)];
};

const SettingsBuilderCSSUI = ({
  isCSSUI,
  widgetTemplateMappingDraftId,
}: {
  isCSSUI: boolean;
  widgetTemplateMappingDraftId?: string;
}) => {
  const widgetTemplateDraft = useSelector(
    (state: State) => state.widgetTemplateDraft,
  );

  const widgetTemplateDraftConfigurations = useSelector(
    (state: State) => state.widgetTemplateDraftConfigurations,
  );

  const widgetTemplateDraftMappingConfigurations = useSelector(
    (state: State) => state.widgetTemplateDraftMappingConfigurations,
  );

  useEffect(() => {
    if (widgetTemplateMappingDraftId) {
      store.dispatch(
        getWidgetTemplateDraftMappingConfigurationsAction(
          widgetTemplateDraft.draftId,
          "MAPPING",
          widgetTemplateMappingDraftId,
        ),
      );
    } else {
      store.dispatch(
        getWidgetTemplateDraftConfigurationsAction(
          widgetTemplateDraft.draftId,
          "UI",
        ),
      );
    }
  }, [widgetTemplateDraft.draftId, widgetTemplateMappingDraftId]);

  const [sections, setSections] = useState<any[]>([]);

  useEffect(() => {
    const next = widgetTemplateDraftMappingConfigurations?.sections?.length
      ? widgetTemplateDraftMappingConfigurations.sections
      : widgetTemplateDraftConfigurations?.sections || [];

    setSections(next);
  }, [
    widgetTemplateDraftMappingConfigurations.sections,
    widgetTemplateDraftConfigurations.sections,
  ]);

  const [openSections, setOpenSections] = useState<boolean[]>([]);

  useEffect(() => {
    setOpenSections(sections.map(() => false));
  }, [sections]);

  const toggleSection = (index: number) => {
    setOpenSections((prev) => {
      const copy = [...prev];
      copy[index] = !copy[index];
      return copy;
    });
  };

  const inputs = useMemo(() => {
    const usedColors = new Set<string>();

    return sections.flatMap((section) =>
      (section.tabs || []).flatMap((tab: any) =>
        (tab.elements || []).map((element: any) => {
          const color = getRandomColor(usedColors);
          usedColors.add(color);

          return {
            id: element.draftId,
            name: element.name,
            value: element.value,
            type: element.type,
            color,
            element,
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
        gap: "24px",
      }}
    >
      {sections.length === 0 ? (
        // <Skeleton
        //   variant="rectangular"
        //   width={350}
        //   height={60}
        //   animation="pulse"
        //   sx={{
        //     bgcolor: "#FFFFFF26",
        //     borderRadius: "6px",
        //   }}
        // />
        <CircularProgress />
      ) : (
        <Box
          sx={{
            width: "350px",
            backgroundColor: "rgba(16, 22, 28, 0.5)",
            borderBottomLeftRadius: "6px",
            borderBottomRightRadius: "6px",
            padding: "10px 20px",
          }}
        >
          {sections.map((section, index) => (
            <Stack key={index}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <TypographyMontserrat600 sx={{ color: "white" }}>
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
                    mt: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  {(section.tabs?.[0]?.elements || []).map((element: any) => {
                    const inputIndex = inputs.findIndex(
                      (i) => i.name === element.name,
                    );

                    const color = inputs[inputIndex]?.color;

                    return (
                      <Box
                        key={element.name}
                        sx={{ display: "flex", alignItems: "center", gap: 2 }}
                      >
                        <Box
                          sx={{
                            width: 24,
                            height: 24,
                            borderRadius: "50%",
                            backgroundColor: color,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <TypographyMontserrat500
                            sx={{ fontSize: 12, color: "black" }}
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
      )}

      {isCSSUI && (
        <Configuration
          inputs={inputs}
          widgetTemplateMappingDraftId={widgetTemplateMappingDraftId}
        />
      )}
    </Box>
  );
};

export default SettingsBuilderCSSUI;
