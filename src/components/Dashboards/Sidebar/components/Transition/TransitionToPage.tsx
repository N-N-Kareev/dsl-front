"use client";
import ComponentRepo from "@/public/icons/ComponentRepo.icon";
import CrossWithBorder from "@/public/icons/CrossWithBorder.icon";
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
import { Select } from "@/src/components/UI/Select/Select";

const TransitionToPage = () => {
  const dispatch = useDispatch();

  const pages = [{ label: "Page1", value: "page1" }];
  const pagesSecond = [{ label: "Page1", value: "page1" }];

  const [activePage, setActivePage] = useState<any>(pages[0]);
  const [activePageSecond, setActivePageSecond] = useState<any>(pagesSecond[0]);

  const onPageChange = (option: any) => {
    setActivePage(option);
  };

  const onPageSecondChange = (option: any) => {
    setActivePageSecond(option);
  };

  const onCloseClick = () => {
    dispatch(appActions.openTransition(false));
    dispatch(appActions.closeToolbarSettings());
  };

  const openTransitionParameters = () => {
    dispatch(appActions.openTransitionToPage(false));
    dispatch(appActions.openTransitionParameters(true));
  };

  const back = () => {
    dispatch(appActions.openTransitionToPage(false));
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
          <TypographyMontserrat500 fontSize={16}>Pages</TypographyMontserrat500>
        </Stack>
        <IconButtonWithoutBackground onClick={onCloseClick}>
          <CrossWithBorder />
        </IconButtonWithoutBackground>
      </Stack>
      <Stack direction="row" gap="9px">
        <Select
          label=""
          onChange={onPageChange}
          options={pages}
          activeOption={activePage}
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
      <TypographyMontserrat500 fontSize="16px">
        Transition Page
      </TypographyMontserrat500>
      <Box sx={{ width: "144px" }}>
        <Select
          label=""
          onChange={onPageSecondChange}
          options={pagesSecond}
          activeOption={activePageSecond}
          size="sm"
        />
      </Box>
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

export default TransitionToPage;
