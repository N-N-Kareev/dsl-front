"use client";

import {
  LightBlueIconButton,
  MediumMUIButton,
  TabMUIButton,
} from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box, IconButton } from "@mui/material";
import React, { useState, useMemo, useEffect } from "react";
import DashboardIcon from "@/public/icons/Dashboard.icon";
import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import { CrossIcon } from "@/public/icons/Cross.icon";
import CustomSelect from "../../WidgetSettingsBuilder/SettingsBuilderCSSUI/CustomSelect/CustomSelect";
import EditStrategyBlocks from "../EditStrategyBlocks/EditStrategyBlocks";
import EditStrategyConfiguration from "../EditStrategyConfiguration/EditStrategyConfiguration";
import { deleteScriptBlockDraftAction } from "@/src/store/actions/ScriptBlockDraft/deleteScriptBlockDraftAction";
import { store } from "@/src/store/store";
import { useSelector } from "react-redux";
import { State } from "@/src/store/initialState";
import EditStrategyColumns from "../../EditStrategyComponentsSecond/EditStrategyColumns/EditStrategyColumns";
import EditStrategyScriptWizard from "../../EditStrategyComponentsSecond/EditStrategyScriptWizard/EditStrategyScriptWizard";
import { createScriptInstanceDraftAction } from "@/src/store/actions/Script/createScriptInstanceDraftAction";
import { clearScriptInstanceBlock } from "@/src/store/counter/scriptInstanceBlockSlice";

const EditStrategySettings = ({
  scriptBlockDraftId,
  scriptId,
}: {
  scriptBlockDraftId: string;
  scriptId: string;
}) => {
  const scriptBlockDraft = useSelector(
    (state: State) => state.scriptBlockDraft,
  );

  console.log("scriptBlockDraft in EditStrategySettings:", scriptBlockDraft);
  const instanceBlockDraft = useSelector(
    (state: State) => state.scriptInstanceBlockDraft,
  );

  const [activeButton, setActiveButton] = useState(() => {
    if (scriptBlockDraft?.type === "SCRIPT_GENERATOR") {
      return "Script Wizard";
    }
    return "Blocks";
  });

  useEffect(() => {
    if (scriptBlockDraft?.type === "SCRIPT_GENERATOR") {
      setActiveButton("Script Wizard");
    } else {
      setActiveButton("Blocks");
    }
  }, [scriptBlockDraft?.type]);

  useEffect(() => {
    const createInstanceDraft = async () => {
      if (!scriptBlockDraft) return;
      try {
        console.log("1) create instance draft for scriptId:");
        store.dispatch(createScriptInstanceDraftAction(scriptId, null));
      } catch (err) {
        console.error("Failed to create instance draft:", err);
      }
    };

    createInstanceDraft();

    return () => {
      store.dispatch(clearScriptInstanceBlock());
    };
  }, [scriptId]);

  const onRemove = async () => {
    store.dispatch(deleteScriptBlockDraftAction(scriptBlockDraftId));
  };

  // Определяем какие вкладки показывать
  const buttons = useMemo(() => {
    if (scriptBlockDraft?.type === "SCRIPT_GENERATOR") {
      return ["Script Wizard", "Columns"];
    }
    return ["Blocks", "Configuration"];
  }, [scriptBlockDraft?.type]);

  const renderActiveTab = () => {
    if (scriptBlockDraft?.type === "SCRIPT_GENERATOR") {
      if (activeButton === "Script Wizard")
        return (
          <EditStrategyScriptWizard
            configurationSections={instanceBlockDraft?.configurationSections}
          />
        );
      if (activeButton === "Columns")
        return (
          <EditStrategyColumns
            io={scriptBlockDraft?.io}
            localDraftId={scriptBlockDraftId}
          />
        );
    } else {
      if (activeButton === "Blocks")
        return (
          <EditStrategyBlocks
            blockSections={instanceBlockDraft?.blockSections}
          />
        );
      if (activeButton === "Configuration")
        return <EditStrategyConfiguration />;
    }
    return null;
  };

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
      {/* === Вкладки === */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "start",
          gap: "5px",
          height: "34px",
        }}
      >
        {buttons.map((button) => (
          <TabMUIButton
            key={button}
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

      {/* === Контент активной вкладки === */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          backgroundColor: "rgba(16, 22, 28, 0.5)",
          padding: "15px 14px",
          alignItems: "start",
          gap: "15px",
        }}
      >
        {renderActiveTab()}

        {/* === Правая панель === */}
        <Box
          sx={{
            display: "flex",
            gap: "51px",
            alignItems: "end",
          }}
        >
          {scriptBlockDraft?.type === "SCRIPT_GENERATOR" ? null : (
            <Box
              sx={{
                display: "flex",
                gap: "34px",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  alignItems: "start",
                }}
              >
                <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                  Choice Section
                </TypographyMontserrat500>
                <CustomSelect value="th" onChange={() => {}} items={["th"]} />
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  alignItems: "start",
                }}
              >
                <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                  Add Section
                </TypographyMontserrat500>
                <Box sx={{ display: "flex", gap: "6px" }}>
                  <IconButton
                    sx={{
                      width: "34px",
                      height: "34px",
                      border: "1px dashed rgba(65, 112, 255, 1)",
                      background: "rgba(65, 112, 255, 0.2)",
                      borderRadius: "6px",
                    }}
                  >
                    <DashboardIcon />
                  </IconButton>
                  <TextFieldConfCustom
                    placeholder=""
                    InputLabelProps={{
                      shrink: false,
                      style: { height: "34px" },
                    }}
                    variant="outlined"
                    inputProps={{
                      style: { height: "34px", padding: "0 14px" },
                    }}
                    onChange={() => {}}
                    value=""
                    sx={{ width: "168px", height: "34px" }}
                  />
                  <LightBlueIconButton>
                    <CrossIcon />
                  </LightBlueIconButton>
                </Box>
              </Box>
            </Box>
          )}

          <MediumMUIButton onClick={onRemove}>
            <TypographyMontserrat500 sx={{ color: "white", fontSize: "16px" }}>
              Remove
            </TypographyMontserrat500>
          </MediumMUIButton>
        </Box>
      </Box>
    </Box>
  );
};

export default EditStrategySettings;
