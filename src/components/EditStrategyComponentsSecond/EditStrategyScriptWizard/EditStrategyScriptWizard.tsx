"use client";

import { CrossIcon } from "@/public/icons/Cross.icon";
import { ScriptWizardInner } from "@/src/components/EditStrategyComponentsSecond/EditStrategyScriptWizard/ScriptWizardInner";
import { TextFieldConfCustom } from "@/src/styles/muiEditorStyles";
import {
  SmallIconButton,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React from "react";
import NumberCircle from "../../WidgetSettingsBuilder/SettingsBuilderCSSUI/NumberCircle/NumberCircle";

export interface IInput {
  color: string;
  name: string;
}

const EditStrategyScriptWizard = () => {
  const inputs: IInput[] = [
    {
      color: "rgba(255, 204, 77, 1)",
      name: "1",
    },
    {
      color: "rgba(138, 10, 244, 1)",
      name: "2",
    },
    {
      color: "rgba(255, 0, 199, 1)",
      name: "3",
    },
  ];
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
          display: "flex",
          flexDirection: "column",
          alignItems: "start",
          gap: "13px",
          paddingTop: "46px",
        }}
      >
        <Box
          sx={{
            width: "760px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            borderRadius: "12px",
            background: "linear-gradient(72.44deg, #0A0F18 0%, #373B44 100%)",
            padding: "24px",
          }}
        >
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
            <SmallIconButton>
              <CrossIcon />
            </SmallIconButton>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <ScriptWizardInner inputs={inputs} />
          </Box>
        </Box>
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
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "start",
              alignItems: "start",
              gap: "14px",
            }}
          >
            {inputs.map((input, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <NumberCircle
                  name={input.name}
                  color={input.color}
                  isPosition={false}
                  isCSSUI
                />
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "4px",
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
                    }}
                  >
                    <TypographyMontserrat500 sx={{ fontSize: "14px" }}>
                      parametr_name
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
                    onChange={(e) => {}}
                    value="default value"
                    sx={{
                      width: "300px",
                      height: "34px",
                    }}
                  />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default EditStrategyScriptWizard;
