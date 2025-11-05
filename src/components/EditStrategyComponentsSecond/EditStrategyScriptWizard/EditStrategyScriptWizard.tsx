"use client";

import React, { useEffect, useState } from "react";
import { Box } from "@mui/system";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { CrossIcon } from "@/public/icons/Cross.icon";
import NumberCircle from "../../WidgetSettingsBuilder/SettingsBuilderCSSUI/NumberCircle/NumberCircle";
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
  SmallIconButton,
} from "@/src/styles/muiStyledGlobal";
import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import { BlockSection } from "@/src/store/counter/scriptBlockDraftSlice";
import classNames from "classnames";

interface EditStrategyScriptWizardProps {
  configurationSections: BlockSection[] | null;
  io?: {
    draftId: string;
    sourceId: string;
    index: number;
    type: string;
    color: string;
    label: string;
  }[];
}

interface SectionUIState {
  isExpanded: boolean;
  activeTabIndex: number;
}

const TAB_BG_ACTIVE = "bg-[#5D5AE0] text-white";
const TAB_BG_INACTIVE = "bg-transparent text-white/80 hover:text-white";
const DEFAULT_CARD_WIDTH = "760px";

const colorCycle = [
  "rgba(255, 204, 77, 1)",
  "rgba(138, 10, 244, 1)",
  "rgba(255, 0, 199, 1)",
  "rgba(0, 161, 255, 1)",
  "rgba(0, 200, 120, 1)",
];

const formatValueForDisplay = (val: any): string => {
  if (val === null || val === undefined) return "";
  if (typeof val === "string") return val;
  if (typeof val === "number") return String(val);
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
};

const EditStrategyScriptWizard: React.FC<EditStrategyScriptWizardProps> = ({
  configurationSections,
  io,
}) => {
  const [uiState, setUiState] = useState<Record<string, SectionUIState>>({});

  useEffect(() => {
    if (!configurationSections) {
      setUiState({});
      return;
    }
    const initial: Record<string, SectionUIState> = {};
    configurationSections.forEach((s) => {
      initial[s.draftId] = {
        isExpanded: true,
        activeTabIndex: s.tabs && s.tabs.length ? 0 : -1,
      };
    });
    setUiState(initial);
  }, [configurationSections]);

  const toggleSection = (id: string) =>
    setUiState((prev) => ({
      ...prev,
      [id]: { ...prev[id], isExpanded: !prev[id].isExpanded },
    }));

  const setActiveTab = (sectionId: string, tabIndex: number) =>
    setUiState((prev) => ({
      ...prev,
      [sectionId]: { ...prev[sectionId], activeTabIndex: tabIndex },
    }));

  if (!configurationSections || configurationSections.length === 0) {
    return (
      <Box
        sx={{
          color: "rgba(255,255,255,0.6)",
          fontSize: "14px",
          textAlign: "center",
          padding: "40px",
        }}
      >
        No configuration sections available
      </Box>
    );
  }

  // Вся обёртка — одна карточка, как в макете
  return (
    <Box>
      <Box
        sx={{
          width: DEFAULT_CARD_WIDTH,
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          borderRadius: "12px",
          background: "linear-gradient(72.44deg, #0A0F18 0%, #373B44 100%)",
          padding: "24px",
          overflowY: "auto",
          maxHeight: "50vh",
          scrollbarWidth: "thin",
          "&::-webkit-scrollbar": {
            width: "6px",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "rgba(255,255,255,0.2)",
            borderRadius: "4px",
          },
          "&::-webkit-scrollbar-thumb:hover": {
            backgroundColor: "rgba(255,255,255,0.4)",
          },
        }}
      >
        {/* Заголовок карточки */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "start",
            gap: "13px",
          }}
        >
          <TypographyMontserrat600 fontSize="16px">
            Parameters
          </TypographyMontserrat600>
          {/* <SmallIconButton onClick={onClose}>
          <CrossIcon />
        </SmallIconButton> */}
        </Box>

        {/* Внутри карточки — перечисление секций (НЕ отдельные карточки) */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            width: "100%",
          }}
        >
          {configurationSections.map((section, sectionIndex) => {
            const sUi = uiState[section.draftId] || {
              isExpanded: true,
              activeTabIndex: section.tabs?.[0] ? 0 : -1,
            };

            return (
              <Box
                key={section.draftId}
                sx={{ display: "flex", flexDirection: "column", gap: 1 }}
              >
                {/* Секция: заголовок (сворачиваемый) */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                  }}
                >
                  <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                    {section.name || `Section ${sectionIndex + 1}`}
                  </TypographyMontserrat500>

                  <Box>
                    <button
                      onClick={() => toggleSection(section.draftId)}
                      style={{
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        padding: 4,
                      }}
                      aria-label={
                        sUi.isExpanded ? "Collapse section" : "Expand section"
                      }
                    >
                      {sUi.isExpanded ? (
                        <KeyboardArrowUpIcon sx={{ color: "#fff" }} />
                      ) : (
                        <KeyboardArrowDownIcon sx={{ color: "#fff" }} />
                      )}
                    </button>
                  </Box>
                </Box>

                {/* Контент секции: табы + полоса + элементы */}
                {sUi.isExpanded && (
                  <Box sx={{ display: "flex", flexDirection: "column" }}>
                    {/* Табы */}
                    <Box
                      sx={{
                        display: "flex",
                        gap: 1,
                        overflowX: "auto",
                        pb: 0.5,
                      }}
                    >
                      {section.tabs.map((tab, tabIdx) => {
                        const isActive = sUi.activeTabIndex === tabIdx;
                        return (
                          <Box
                            key={tab.draftId}
                            onClick={() =>
                              setActiveTab(section.draftId, tabIdx)
                            }
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              px: 3,
                              py: "6px",
                              cursor: "pointer",
                              borderTopLeftRadius: "6px",
                              borderTopRightRadius: "6px",
                              userSelect: "none",
                            }}
                            className={classNames(
                              isActive ? TAB_BG_ACTIVE : TAB_BG_INACTIVE,
                            )}
                          >
                            <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                              {tab.name || `Tab ${tabIdx + 1}`}
                            </TypographyMontserrat500>
                          </Box>
                        );
                      })}
                    </Box>

                    {/* Полоска под табами */}
                    <Box
                      sx={{
                        height: "1px",
                        background: "rgba(246, 246, 251, 0.5)",
                        width: "100%",
                      }}
                    />

                    {/* Элементы активного таба */}
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        pt: 1,
                      }}
                    >
                      {section.tabs &&
                      section.tabs[sUi.activeTabIndex] &&
                      section.tabs[sUi.activeTabIndex].elements &&
                      section.tabs[sUi.activeTabIndex].elements.length > 0 ? (
                        section.tabs[sUi.activeTabIndex].elements.map(
                          (el, elIndex) => {
                            const circleColor =
                              colorCycle[elIndex % colorCycle.length] ||
                              colorCycle[0];
                            return (
                              <Box
                                key={el.draftId}
                                sx={{
                                  display: "flex",
                                  justifyContent: "flex-start",
                                  alignItems: "center",
                                  gap: "10px",
                                }}
                              >
                                <NumberCircle
                                  name={(elIndex + 1).toString()}
                                  color={circleColor}
                                  isPosition={false}
                                  isCSSUI
                                />

                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                  }}
                                >
                                  <Box
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      padding: "8px 47px 9px 18px",
                                      background: "rgba(255, 255, 255, 0.15)",
                                      borderRadius: "4px",
                                      height: "34px",
                                      width: "300px",
                                    }}
                                  >
                                    <TypographyMontserrat500
                                      sx={{ fontSize: "14px" }}
                                    >
                                      {el.name || "parameter_name"}
                                    </TypographyMontserrat500>
                                  </Box>

                                  <TextFieldConfCustom
                                    placeholder="Enter parameter key"
                                    InputLabelProps={{
                                      shrink: false,
                                      style: { height: "34px" },
                                    }}
                                    variant="outlined"
                                    inputProps={{
                                      style: {
                                        height: "34px",
                                        padding: "0 14px",
                                      },
                                    }}
                                    value={formatValueForDisplay(
                                      (el as any).value,
                                    )}
                                    sx={{ width: "300px", height: "34px" }}
                                    disabled
                                  />
                                </Box>
                              </Box>
                            );
                          },
                        )
                      ) : (
                        <Box
                          sx={{
                            color: "rgba(255,255,255,0.6)",
                            fontSize: "14px",
                            pl: 1,
                          }}
                        >
                          No elements in this tab
                        </Box>
                      )}
                    </Box>
                  </Box>
                )}
              </Box>
            );
          })}
        </Box>

        {/* Configuration label under all */}
      </Box>
      {/* Configuration label under all */}
      <Box
        sx={{ pt: 2, display: "flex", flexDirection: "column", gap: "14px" }}
      >
        <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
          Configuration
        </TypographyMontserrat500>

        {io && io.length > 0 ? (
          io.map((input, index) => (
            <Box
              key={input.draftId}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <NumberCircle
                name={(index + 1).toString()}
                color={input.color}
                isPosition={false}
                isCSSUI
              />
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    padding: "8px 47px 9px 18px",
                    background: "rgba(255, 255, 255, 0.15)",
                    borderRadius: "4px",
                    height: "34px",
                    width: "300px",
                  }}
                >
                  <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                    {input.label || "parameter_name"}
                  </TypographyMontserrat500>
                </Box>

                <TextFieldConfCustom
                  placeholder="Enter parameter key"
                  InputLabelProps={{
                    shrink: false,
                    style: { height: "34px" },
                  }}
                  variant="outlined"
                  inputProps={{
                    style: {
                      height: "34px",
                      padding: "0 14px",
                    },
                  }}
                  value={input.sourceId || ""}
                  sx={{ width: "300px", height: "34px" }}
                  disabled
                />
              </Box>
            </Box>
          ))
        ) : (
          <TypographyMontserrat500
            sx={{
              fontSize: "14px",
              color: "rgba(255,255,255,0.6)",
              pl: 1,
            }}
          >
            No configuration inputs
          </TypographyMontserrat500>
        )}
      </Box>
    </Box>
  );
};

export default EditStrategyScriptWizard;
