"use client";

import React, { useEffect, useState } from "react";
import { Box } from "@mui/system";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import NumberCircle from "../../WidgetSettingsBuilder/SettingsBuilderCSSUI/NumberCircle/NumberCircle";
import classNames from "classnames";
import {
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { store } from "@/src/store/store";
import { updateScriptInstanceElementValueAction } from "@/src/store/actions/Script/updateScriptInstanceElementValueAction";
import { useSearchParams } from "next/navigation";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import { ScriptInstanseConfigurationSection } from "@/src/store/counter/scriptInstanceBlockSlice";
import { ComponentType } from "../../ScriptWizard/config/componentTypes";
import { RenderField } from "../../SideBarUPD/helpers/renderMetadataValueField";
import { ScriptInstanceSection } from "@/src/store/counter/scriptInstanceBlockDraftSlice";

interface EditStrategyScriptWizardProps {
  configurationSections: ScriptInstanceSection[] | null;
}

interface SectionUIState {
  isExpanded: boolean;
  activeTabIndex: number;
}

export interface ConfigElement<T extends ComponentType = ComponentType> {
  id: string;
  value: any;
  type: T;
  metadata: Record<string, any>;
  color: string;
  name: string;
}

const DEFAULT_CARD_WIDTH = "760px";
const TAB_BG_ACTIVE = "bg-[#5D5AE0] text-white";
const TAB_BG_INACTIVE = "bg-transparent text-white/80 hover:text-white";

// Генерация случайного цвета

export const generateRandomColor = (): string => {
  const random = crypto.getRandomValues(new Uint32Array(1))[0];

  const hex = random.toString(16).slice(0, 6).padEnd(6, "0");

  return `#${hex}`;
};

// Хук для генерации уникальных цветов для элементов
export const useElementsWithColors = (
  configurationSections: ScriptInstanceSection[] | null,
) => {
  const [coloredElements, setColoredElements] = useState<
    Record<string, string>
  >({});

  useEffect(() => {
    if (!configurationSections) return;

    const usedColors = new Set<string>();
    const colorsMap: Record<string, string> = {};

    configurationSections.forEach((section) => {
      section.tabs.forEach((tab) => {
        tab.elements.forEach((el) => {
          let color = generateRandomColor();
          while (usedColors.has(color)) {
            color = generateRandomColor();
          }
          usedColors.add(color);
          colorsMap[el.id] = color;
        });
      });
    });

    setColoredElements(colorsMap);
  }, [configurationSections]);

  return coloredElements;
};

const EditStrategyScriptWizard: React.FC<EditStrategyScriptWizardProps> = ({
  configurationSections,
}) => {
  const searchParams = useSearchParams();
  const scriptId = searchParams.get("scriptId");
  const [uiState, setUiState] = useState<Record<string, SectionUIState>>({});
  const elementColors = useElementsWithColors(configurationSections);
  const instance = useSelector((state: State) => state.scriptInstanceDraft);

  const [configElements, setConfigElements] = useState<ConfigElement[]>([]);

  // Инициализация UI состояния секций
  useEffect(() => {
    if (!configurationSections) {
      setUiState({});
      return;
    }
    const initial: Record<string, SectionUIState> = {};
    configurationSections.forEach((s) => {
      initial[s.id] = {
        isExpanded: true,
        activeTabIndex: s.tabs && s.tabs.length ? 0 : -1,
      };
    });
    setUiState(initial);
  }, [configurationSections]);

  // Формируем массив configElements
  useEffect(() => {
    if (!configurationSections) return;

    const allElements: ConfigElement[] = [];
    configurationSections.forEach((section) => {
      section.tabs.forEach((tab) => {
        tab.elements.forEach((el) => {
          allElements.push({
            id: el.id,
            name: el.name,
            value: el.value,
            metadata: el.metadata,
            color: elementColors[el.id] || "#fff",
            type: el.type,
          });
        });
      });
    });
    setConfigElements(allElements);
  }, [configurationSections, elementColors]);

  const toggleSection = (id: string) =>
    setUiState((prev) => ({
      ...prev,
      [id]: { ...prev[id], isExpanded: !prev[id].isExpanded },
    }));

  const setActiveTab = (sectionId: string, tabIndex: number) => {
    setUiState((prev) => ({
      ...prev,
      [sectionId]: { ...prev[sectionId], activeTabIndex: tabIndex },
    }));
  };

  if (!scriptId || !instance) return null;

  const handleBlur = (key: string, value: any, el: ConfigElement | null) => {
    if (!el) return;
    store.dispatch(
      updateScriptInstanceElementValueAction(
        scriptId,
        instance?.draftId,
        el.id,
        { ...el.value, [key]: value },
      ),
    );
  };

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

  return (
    <Box>
      {/* Параметры */}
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
          "&::-webkit-scrollbar": { width: "6px" },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "rgba(255,255,255,0.2)",
            borderRadius: "4px",
          },
          "&::-webkit-scrollbar-thumb:hover": {
            backgroundColor: "rgba(255,255,255,0.4)",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
            gap: "13px",
          }}
        >
          <TypographyMontserrat600 fontSize="16px">
            Parameters
          </TypographyMontserrat600>
        </Box>

        {configurationSections.map((section, sectionIndex) => {
          const sUi = uiState[section.id] || {
            isExpanded: true,
            activeTabIndex: section.tabs?.[0] ? 0 : -1,
          };
          return (
            <Box
              key={section.id}
              sx={{ display: "flex", flexDirection: "column", gap: 1 }}
            >
              {/* Заголовок секции */}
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
                    onClick={() => toggleSection(section.id)}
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

              {/* Контент секции */}
              {sUi.isExpanded && (
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  {/* Табы */}
                  <Box
                    sx={{ display: "flex", gap: 1, overflowX: "auto", pb: 0.5 }}
                  >
                    {section.tabs.map((tab, tabIdx) => {
                      const isActive = sUi.activeTabIndex === tabIdx;
                      return (
                        <Box
                          key={tab.id}
                          onClick={() => setActiveTab(section.id, tabIdx)}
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
                    {section.tabs[sUi.activeTabIndex]?.elements.map(
                      (el, elIndex) => (
                        <Box
                          key={el.id}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                          }}
                        >
                          <NumberCircle
                            name={(elIndex + 1).toString()}
                            color={elementColors[el.id]}
                            isPosition={false}
                            isCSSUI
                          />
                          <TypographyMontserrat500>
                            {el.name}
                          </TypographyMontserrat500>
                        </Box>
                      ),
                    )}
                  </Box>
                </Box>
              )}
            </Box>
          );
        })}
      </Box>

      {/* Configuration */}
      <Box
        sx={{ pt: 2, display: "flex", flexDirection: "column", gap: "14px" }}
      >
        <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
          Configuration
        </TypographyMontserrat500>

        {configElements.length > 0 ? (
          configElements.map((el, index) => (
            <Box
              key={el.id}
              sx={{
                display: "flex",
                alignItems: "center",
                marginBottom: "1px",
              }}
            >
              <NumberCircle
                name={(index + 1).toString()}
                color={el.color}
                isPosition={false}
                isCSSUI
              />
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  padding: "8px 47px 9px 18px",
                  background: "rgba(255, 255, 255, 0.15)",
                  borderRadius: "4px",
                  height: "34px",
                  marginLeft: "10px",
                  marginRight: "5px",
                }}
              >
                <TypographyMontserrat500 sx={{ minWidth: "60px" }}>
                  {el.name}
                </TypographyMontserrat500>
              </Box>

              {Object.entries(el.value).map(([key, val]) => (
                <div key={key} className="p-0 rounded flex flex-col gap-0">
                  <RenderField
                    type={el.type}
                    keyProp={key}
                    value={val}
                    onChange={handleBlur}
                    elem={el}
                    inline={true}
                  />
                </div>
              ))}
            </Box>
          ))
        ) : (
          <TypographyMontserrat500
            sx={{ fontSize: "14px", color: "rgba(255,255,255,0.6)", pl: 1 }}
          >
            No configuration elements
          </TypographyMontserrat500>
        )}
      </Box>
    </Box>
  );
};

export default EditStrategyScriptWizard;
