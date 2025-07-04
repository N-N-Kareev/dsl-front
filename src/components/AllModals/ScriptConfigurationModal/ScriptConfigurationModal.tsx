"use client";

import { CrossIcon } from "@/public/icons/Cross.icon";
import { InfoIcon } from "@/public/icons/Info.icon";
import { StyledBackdrop } from "@/public/style";
import {
  BigLightBlueButton,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { ConfigurationInnerButton } from "@/src/styles/muiEditorStyles";
import { BlueButton } from "@/src/styles/muiStyledGlobal";
import { Box, Grid, Modal, Stack } from "@mui/material";
import { useState } from "react";
import ConfigurationScheduleMode from "./ConfigurationScheduleMode/ConfigurationScheduleMode";
import ConfigurationEnvVariablesMode from "./ConfigurationEnvVariablesMode/ConfigurationEnvVariablesMode";
import { InfoForm } from "./InfoForm";
import ConfigurationInputsMode from "./ConfigurationInputsMode/ConfigurationInputsMode";

const ScriptConfigurationModal = ({
  openModal,
  handleCloseModal,
}: {
  openModal: boolean;
  handleCloseModal: () => void;
}) => {
  const [selectedMode, setSelectedMode] = useState<string>("Schedule");

  return (
    <Modal
      open={openModal}
      onClose={handleCloseModal}
      BackdropComponent={StyledBackdrop}
    >
      <Stack
        alignItems={"center"}
        sx={{
          position: "absolute" as "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "808px",
          padding: "24px",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          background: "linear-gradient(72deg, #0A0F18 0%, #373B44 100%)",
          borderRadius: "12px",
        }}
      >
        <Stack
          flexDirection={"column"}
          sx={{ width: "100%", justifyContent: "start", marginBottom: "14px" }}
        >
          <Stack
            flexDirection={"row"}
            sx={{
              width: "100%",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Stack
              flexDirection={"row"}
              gap={"10px"}
              sx={{ alignItems: "center", justifyContent: "start" }}
            >
              <TypographyMontserrat500 sx={{ fontSize: "16px" }}>
                {"Configuration"}
              </TypographyMontserrat500>
              <InfoIcon />
            </Stack>
            <BlueButton disableTouchRipple={true} onClick={handleCloseModal}>
              <CrossIcon />
            </BlueButton>
          </Stack>
        </Stack>
        <Box
          sx={{
            width: "100%",
            padding: "5px",
            borderRadius: "6px",
            backgroundColor: "#10161C80",
            marginBottom: "14px",
          }}
        >
          <Grid
            gridTemplateColumns={
              "[start] 25% [taskDetailsLine] 24% [scheduleLine] 24% [environmentVariablesLine] 25% [inputsOutputsLine]"
            }
            sx={{
              display: "inline-grid",
              width: "100%",
              gap: "5px",
            }}
          >
            <ConfigurationInnerButton
              selected={selectedMode === "Task Details" ? true : false}
              sx={{ justifyItems: "center", gap: "8px" }}
              onClick={() => setSelectedMode("Task Details")}
              disableTouchRipple
            >
              <TypographyMontserrat600 sx={{ fontSize: "12px" }}>
                Task Details
              </TypographyMontserrat600>
            </ConfigurationInnerButton>
            <ConfigurationInnerButton
              selected={selectedMode === "Schedule" ? true : false}
              sx={{ justifyItems: "center", gap: "8px" }}
              onClick={() => setSelectedMode("Schedule")}
              disableTouchRipple
            >
              <TypographyMontserrat600 sx={{ fontSize: "12px" }}>
                Schedule
              </TypographyMontserrat600>
            </ConfigurationInnerButton>
            <ConfigurationInnerButton
              selected={selectedMode === "Environment Variables" ? true : false}
              sx={{ justifyItems: "center", gap: "8px" }}
              onClick={() => setSelectedMode("Environment Variables")}
              disableTouchRipple
            >
              <TypographyMontserrat600 sx={{ fontSize: "12px" }}>
                Environment Variables
              </TypographyMontserrat600>
            </ConfigurationInnerButton>

            <ConfigurationInnerButton
              selected={selectedMode === "Inputs" ? true : false}
              sx={{ justifyItems: "center", gap: "8px" }}
              onClick={() => setSelectedMode("Inputs")}
              disableTouchRipple
            >
              <TypographyMontserrat600 sx={{ fontSize: "12px" }}>
                Inputs/Outputs
              </TypographyMontserrat600>
            </ConfigurationInnerButton>
          </Grid>
        </Box>
        {selectedMode === "Task Details" && (
          <Box sx={{ width: "100%" }}>
            <InfoForm title="Task Details" />
          </Box>
        )}
        {selectedMode === "Schedule" && (
          <Stack sx={{ width: "100%" }}>
            <ConfigurationScheduleMode />
          </Stack>
        )}
        {selectedMode === "Environment Variables" && (
          <ConfigurationEnvVariablesMode />
        )}
        {selectedMode === "Inputs" && <ConfigurationInputsMode />}
        <Stack
          direction={"row"}
          sx={{ width: "100%", justifyContent: "end", marginTop: "24px" }}
        >
          <BigLightBlueButton
            onClick={handleCloseModal}
            disableTouchRipple={true}
          >
            Save
          </BigLightBlueButton>
        </Stack>
      </Stack>
    </Modal>
  );
};

export default ScriptConfigurationModal;
