"use client";

import { MediumMUIButton, TabMUIButton } from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Box } from "@mui/system";
import React, { useState } from "react";
import EditStrategyScriptWizard from "../EditStrategyScriptWizard/EditStrategyScriptWizard";
import EditStrategyColumns from "../EditStrategyColumns/EditStrategyColumns";

const EditStrategySettingsSecond = () => {
  const buttons = ["Script Wizard", "Columns"];

  const [activeButton, setActiveButton] = useState("Script Wizard");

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
            onClick={() => {
              setActiveButton(button);
            }}
            sx={{
              padding: "0",
              margin: "0",
              minWidth: "180px",
              p: "0 20px 0 20px",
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
          position: "relative",
        }}
      >
        {activeButton === "Script Wizard" ? (
          <EditStrategyScriptWizard />
        ) : (
          <EditStrategyColumns />
        )}
        <Box
          sx={{
            position: "absolute",
            top: "21px",
            right: "53px",
            display: "flex",
            gap: "51px",
            alignItems: "end",
          }}
        >
          <MediumMUIButton>
            <TypographyMontserrat500 sx={{ color: "white", fontSize: "16px" }}>
              Remove
            </TypographyMontserrat500>
          </MediumMUIButton>
        </Box>
      </Box>
    </Box>
  );
};

export default EditStrategySettingsSecond;
