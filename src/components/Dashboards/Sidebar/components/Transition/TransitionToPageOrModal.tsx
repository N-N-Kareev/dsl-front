"use client";
import CrossWithBorder from "@/public/icons/CrossWithBorder.icon";
import ComponentRepo from "@/public/icons/ComponentRepo.icon";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import {
  BigLightBlueButton,
  IconButtonWithoutBackground,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";
import { Popover } from "@mui/material";
import { Box, Stack } from "@mui/system";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { store } from "@/src/store/store";
import { getWidgetDraftComponentsAction } from "@/src/store/actions/Dashboard/getWidgetDraftComponentsAction";
import { WidgetDraftComponent } from "@/src/store/slices/dashboard.slice";

const TransitionToPageOrModal = ({
  setActiveComponent,
  setIsTransition,
}: {
  setActiveComponent: React.Dispatch<
    React.SetStateAction<WidgetDraftComponent | null>
  >;
  setIsTransition: React.Dispatch<
    React.SetStateAction<"OPEN_DASHBOARD" | "POPUP_DASHBOARD" | null>
  >;
}) => {
  const [openModal, setOpenModal] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const dispatch = useDispatch();

  const { toolbar } = useAppSelector((state) => state.common);

  useEffect(() => {
    if (toolbar.settings?.widgetId) {
      console.log("getWidgetDraftComponentsAction");
      store.dispatch(
        getWidgetDraftComponentsAction(toolbar.settings?.widgetId),
      );
    }
  }, [toolbar.settings?.widgetId]);

  const widgetDraftComponents = useAppSelector(
    (state) => state.dashboard.widgetDraftComponents,
  );

  console.log("widgetDraftComponents", widgetDraftComponents);

  const onCloseClick = () => {
    dispatch(appActions.openTransition(false));
    dispatch(appActions.openTransitionToPage(false));
    dispatch(appActions.openTransitionToModal(false));
    dispatch(appActions.openTransitionParameters(false));
    dispatch(appActions.closeToolbarSettings());
  };

  const openTransitionToPage = () => {
    dispatch(appActions.openTransitionToPageOrModal(false));
    setIsTransition("OPEN_DASHBOARD");
    dispatch(appActions.openTransitionToPage(true));
  };
  const openTransitionToModal = () => {
    dispatch(appActions.openTransitionToPageOrModal(false));
    setIsTransition("POPUP_DASHBOARD");
    dispatch(appActions.openTransitionToModal(true));
  };

  return (
    <div
      className="p-4 bg-black bg-opacity-50 h-full"
      style={{
        background: "transparent",
        display: "flex",
        flexDirection: "column",
        gap: "22px",
      }}
    >
      <Stack direction="row" justifyContent="space-between">
        <Stack direction="row" gap="8px">
          <ComponentRepo />
          <TypographyMontserrat500 fontSize={16}>
            Components
          </TypographyMontserrat500>
        </Stack>
        <IconButtonWithoutBackground onClick={onCloseClick}>
          <CrossWithBorder />
        </IconButtonWithoutBackground>
      </Stack>
      <Stack direction="column" gap="14px">
        {widgetDraftComponents?.content.map((component, index) => (
          <Box key={index}>
            <Stack direction="row" justifyContent="space-between">
              <TypographyMontserrat500 fontSize="13px">
                {component.name}
              </TypographyMontserrat500>
              <LightBlueIconButton
                disableTouchRipple={true}
                onClick={(event) => {
                  setAnchorEl(event.currentTarget);
                  setOpenModal(true);
                  setActiveComponent(component);
                  console.log("setActiveComponent", component);
                }}
              >
                <TypographyMontserrat500
                  sx={{ fontSize: "16px", color: "#D3D6E7" }}
                >
                  ...
                </TypographyMontserrat500>
              </LightBlueIconButton>
            </Stack>
            <Popover
              open={openModal}
              anchorEl={anchorEl}
              onClose={(e) => setOpenModal(false)}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "center",
              }}
              PaperProps={{
                sx: {
                  backgroundColor: "transparent",
                },
              }}
              sx={{
                marginTop: "10px",
              }}
            >
              <Stack
                flexDirection={"column"}
                sx={{
                  padding: "12px 6px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(16, 22, 28)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  gap: "10px",
                }}
              >
                <BigLightBlueButton onClick={() => openTransitionToPage()}>
                  <TypographyMontserrat500 fontSize="16px">
                    Add Page
                  </TypographyMontserrat500>
                </BigLightBlueButton>
                <BigLightBlueButton onClick={() => openTransitionToModal()}>
                  <TypographyMontserrat500 fontSize="16px">
                    Add Modal
                  </TypographyMontserrat500>
                </BigLightBlueButton>
              </Stack>
            </Popover>
          </Box>
        ))}
      </Stack>
    </div>
  );
};

export default TransitionToPageOrModal;
