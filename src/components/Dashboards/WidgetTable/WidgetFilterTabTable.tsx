"use client";

import { CloseIcon, PlusIcon } from "@/assets/icons";
import {
  BigLightBlueButton,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { Button, Switch } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useState } from "react";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { CrossIcon } from "@/public/icons/Cross.icon";
import { ArrowUpIcon } from "@/public/icons/ArrowUp.icon";
import KeyContextModal from "./KeyContextModal";
import FilterModal from "./FilterModal";

const WidgetFilterTabTable = () => {
  const [openKeyModal, setOpenKeyModal] = useState(false);
  const [anchorElKey, setAnchorElKey] = useState<null | HTMLElement>(null);
  const [openFilterModal, setOpenFilterModal] = useState(false);
  const [anchorElFilter, setAnchorElFilter] = useState<null | HTMLElement>(
    null,
  );

  return (
    <div className="flex flex-col bg-dsl-dark">
      <Stack gap="109px" direction="column" padding="18px 30px 43px 30px">
        <Stack gap="23px" direction="column">
          <Stack
            justifyContent="space-between"
            direction="row"
            alignItems="center"
          >
            <TypographyMontserrat600 fontSize={14}>
              AND/OR
            </TypographyMontserrat600>
            <Switch />
          </Stack>
          <Stack
            justifyContent="space-between"
            direction="row"
            alignItems="center"
            gap="23px"
          >
            <TypographyMontserrat600 fontSize={14}>
              Key Context
            </TypographyMontserrat600>
            <Button
              sx={{
                width: "194px",
                height: "34px",
                borderRadius: "6px",
                border: "none",
                background: "rgba(255, 255, 255, 0.15)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                textTransform: "initial",
                padding: "5px 13px 5px 16px",
              }}
              onClick={(event) => {
                setAnchorElKey(event.currentTarget);
                setOpenKeyModal(true);
              }}
            >
              <TypographyMontserrat500
                fontSize={14}
                color="rgba(211, 214, 231, 1)"
              >
                Security
              </TypographyMontserrat500>
              <ArrowUpIcon />
            </Button>
            <LightBlueIconButton sx={{ width: "30px", height: "30px" }}>
              <CrossIcon />
            </LightBlueIconButton>
          </Stack>
          <Stack
            justifyContent="space-between"
            direction="row"
            alignItems="center"
            gap="23px"
          >
            <TypographyMontserrat600 fontSize={14}>
              Key Context
            </TypographyMontserrat600>
            <Button
              sx={{
                width: "194px",
                height: "34px",
                borderRadius: "6px",
                border: "none",
                background: "rgba(255, 255, 255, 0.15)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                textTransform: "initial",
                padding: "5px 13px 5px 16px",
              }}
              onClick={(event) => {
                setAnchorElKey(event.currentTarget);
                setOpenKeyModal(true);
              }}
            >
              <TypographyMontserrat500
                fontSize={14}
                color="rgba(211, 214, 231, 1)"
              >
                Security
              </TypographyMontserrat500>
              <ArrowUpIcon />
            </Button>
            <LightBlueIconButton sx={{ width: "30px", height: "30px" }}>
              <CrossIcon />
            </LightBlueIconButton>
          </Stack>
          <Stack justifyContent="center" direction="row" alignItems="center">
            <LightBlueIconButton sx={{ width: "140px", height: "30px" }}>
              <PlusIcon color="rgba(255, 255, 255, 1)" />
            </LightBlueIconButton>
          </Stack>
          <Stack
            justifyContent="space-between"
            direction="row"
            alignItems="center"
            gap="23px"
          >
            <TypographyMontserrat600 fontSize={14}>
              Filter by Value
            </TypographyMontserrat600>
            <Button
              sx={{
                width: "194px",
                height: "34px",
                borderRadius: "6px",
                border: "none",
                background: "rgba(255, 255, 255, 0.15)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                textTransform: "initial",
                padding: "5px 13px 5px 16px",
              }}
              onClick={(event) => {
                setAnchorElFilter(event.currentTarget);
                setOpenFilterModal(true);
              }}
            >
              <TypographyMontserrat500
                fontSize={14}
                color="rgba(211, 214, 231, 1)"
              >
                Greater than
              </TypographyMontserrat500>
              <ArrowUpIcon />
            </Button>
            <LightBlueIconButton sx={{ width: "30px", height: "30px" }}>
              <CrossIcon />
            </LightBlueIconButton>
          </Stack>
          <Stack justifyContent="center" direction="row" alignItems="center">
            <LightBlueIconButton sx={{ width: "140px", height: "30px" }}>
              <PlusIcon color="rgba(255, 255, 255, 1)" />
            </LightBlueIconButton>
          </Stack>
          <Stack
            justifyContent="space-between"
            direction="row"
            alignItems="center"
            gap="23px"
          >
            <TypographyMontserrat600 fontSize={14}>
              Filter by Index
            </TypographyMontserrat600>
            <Button
              sx={{
                width: "194px",
                height: "34px",
                borderRadius: "6px",
                border: "none",
                background: "rgba(255, 255, 255, 0.15)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                textTransform: "initial",
                padding: "5px 13px 5px 16px",
              }}
              onClick={(event) => {
                setAnchorElFilter(event.currentTarget);
                setOpenFilterModal(true);
              }}
            >
              <TypographyMontserrat500
                fontSize={14}
                color="rgba(211, 214, 231, 1)"
              >
                Greater than
              </TypographyMontserrat500>
              <ArrowUpIcon />
            </Button>
            <LightBlueIconButton sx={{ width: "30px", height: "30px" }}>
              <CrossIcon />
            </LightBlueIconButton>
          </Stack>
          <Stack justifyContent="center" direction="row" alignItems="center">
            <LightBlueIconButton sx={{ width: "140px", height: "30px" }}>
              <PlusIcon color="rgba(255, 255, 255, 1)" />
            </LightBlueIconButton>
          </Stack>
          <Stack
            justifyContent="space-between"
            direction="row"
            alignItems="center"
          >
            <TypographyMontserrat600 fontSize={14}>
              Get Last
            </TypographyMontserrat600>
            <Switch />
          </Stack>
        </Stack>
        <Stack
          direction="row"
          justifyContent="end"
          alignItems="center"
          gap="8px"
        >
          <BigLightBlueButton>
            <TypographyMontserrat500 fontSize="16px">
              RUN
            </TypographyMontserrat500>
          </BigLightBlueButton>
          <BigLightBlueButton>
            <TypographyMontserrat500 fontSize="16px">
              SAVE
            </TypographyMontserrat500>
          </BigLightBlueButton>
        </Stack>
      </Stack>
      <KeyContextModal
        openModal={openKeyModal}
        anchorEl={anchorElKey}
        setOpenModal={setOpenKeyModal}
      />
      <FilterModal
        openModal={openFilterModal}
        anchorEl={anchorElFilter}
        setOpenModal={setOpenFilterModal}
      />
    </div>
  );
};

export default WidgetFilterTabTable;
