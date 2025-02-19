"use client";
import ComponentRepo from "@/public/icons/ComponentRepo.icon";
import CrossWithBorder from "@/public/icons/CrossWithBorder.icon";
import { Select } from "@/src/components/UI/Select/Select";
import { appActions } from "@/src/store/slices/app.slice";
import {
  BigGreyButton,
  BigLightBlueButton,
  IconButtonWithoutBackground,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";
import { Box, Stack } from "@mui/system";
import React, { useState } from "react";
import { useDispatch } from "react-redux";

const TransitionToModal = () => {
  const dispatch = useDispatch();

  const modals = [{ label: "Page1", value: "page1" }];

  const [activeModal, setActiveModal] = useState<any>(modals[0]);

  const onModalChange = (option: any) => {
    setActiveModal(option);
  };

  const onCloseClick = () => {
    dispatch(appActions.openTransition(false));
    dispatch(appActions.closeToolbarSettings());
  };

  const openTransitionParameters = () => {
    dispatch(appActions.openTransitionToModal(false));
    dispatch(appActions.openTransitionParameters(true));
  };

  const back = () => {
    dispatch(appActions.openTransitionToModal(false));
    dispatch(appActions.openTransitionToPageOrModal(true));
  };

  return (
    <div
      className="p-4 bg-black bg-opacity-50 h-full"
      style={{
        backgroundColor: "rgb(35, 40, 49)",
        display: "flex",
        flexDirection: "column",
        gap: "22px",
      }}
    >
      <Stack direction="row" justifyContent="space-between">
        <Stack direction="row" gap="8px">
          <ComponentRepo />
          <TypographyMontserrat500 fontSize={16}>Modal</TypographyMontserrat500>
        </Stack>
        <IconButtonWithoutBackground onClick={onCloseClick}>
          <CrossWithBorder />
        </IconButtonWithoutBackground>
      </Stack>
      <Stack direction="row" gap="9px">
        <Select
          label=""
          onChange={onModalChange}
          options={modals}
          activeOption={activeModal}
          size="sm"
        />
        <BigLightBlueButton
          sx={{ height: "36px" }}
          onClick={openTransitionParameters}
        >
          <TypographyMontserrat500 fontSize="13px">
            Parameters
          </TypographyMontserrat500>
        </BigLightBlueButton>
      </Stack>
      <Box sx={{ height: "180px" }} />
      <Stack direction="row" justifyContent="end">
        <BigGreyButton onClick={back}>
          <TypographyMontserrat500 fontSize="16px">
            Back
          </TypographyMontserrat500>
        </BigGreyButton>
      </Stack>
    </div>
  );
};

export default TransitionToModal;
