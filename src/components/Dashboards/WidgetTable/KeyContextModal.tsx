import { CrossIcon } from "@/assets/icons";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { deleteDashboardDraftParametersAction } from "@/src/store/actions/deleteDashboardDraftParametersAction";
import { getDashboardDraftParametersAction } from "@/src/store/actions/getDashboardDraftParametersAction";
import { store } from "@/src/store/store";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import { Button, Popover, TextField } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useEffect, useState } from "react";

const KeyContextModal = ({
  openModal,
  anchorEl,
  setOpenModal,
  generateId,
  onFilterParameterChange,
  activeParameterName,
  setActiveParameterName,
  dashboardParameterDraftId,
}: {
  openModal: boolean;
  anchorEl: HTMLElement | null;
  generateId: string;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  onFilterParameterChange: (
    dashboardParameterDraftId: string,
    id: string,
  ) => void;
  activeParameterName: string | undefined;
  dashboardParameterDraftId: string;
  setActiveParameterName: React.Dispatch<
    React.SetStateAction<string | undefined>
  >;
}) => {
  const { tempDashboard } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    if (tempDashboard?.draftId) {
      store.dispatch(getDashboardDraftParametersAction(tempDashboard?.draftId));
    }
  }, [tempDashboard?.draftId]);

  const { dashboardDraftParameters } = useAppSelector(
    (state) => state.dashboard,
  );

  useEffect(() => {
    if (dashboardDraftParameters?.content && dashboardParameterDraftId) {
      const dashboardDraftParameter = dashboardDraftParameters.content.find(
        (i) => i.draftId === dashboardParameterDraftId,
      );
      if (dashboardDraftParameter) {
        setActiveParameterName(dashboardDraftParameter.name);
      }
    }
  }, [dashboardDraftParameters, dashboardParameterDraftId]);

  const [activeParameter, setActiveParameter] = useState<string>(
    dashboardParameterDraftId,
  );

  return (
    <Popover
      open={openModal}
      anchorEl={anchorEl}
      onClose={(e) => setOpenModal(false)}
      anchorOrigin={{
        vertical: "top",
        horizontal: "center",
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
        marginTop: "40px",
      }}
    >
      <Stack
        flexDirection={"column"}
        sx={{
          width: "182px",
          padding: "12px 6px",
          borderRadius: "10px",
          backgroundColor: "rgba(16, 22, 28)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
        }}
        gap="6px"
      >
        {/* <TextField
          sx={{
            width: "163px",
            height: "30px",
            borderRadius: "10px",
            backgroundColor: "rgba(217, 217, 217, 1)",
          }}
        /> */}
        {dashboardDraftParameters?.content.map((item, index) => (
          <Stack
            key={index}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Button
              sx={{
                background: activeParameter === item.draftId ? "#4170FF" : "",
                color: "#fff",
              }}
              onClick={() => {
                setActiveParameter(item.draftId);
                setActiveParameterName(item.name);
                onFilterParameterChange(item.draftId, generateId);
              }}
            >
              <TypographyMontserrat500 fontSize={14}>
                {item.name}
              </TypographyMontserrat500>
            </Button>
            <LightBlueIconButton
              sx={{ width: "30px", height: "30px" }}
              onClick={() =>
                store.dispatch(
                  deleteDashboardDraftParametersAction(item.draftId),
                )
              }
            >
              <CrossIcon color="rgba(255, 255, 255, 1)" />
            </LightBlueIconButton>
          </Stack>
        ))}
        {/* <LightBlueIconButton sx={{ width: "100%", height: "30px", gap: "8px" }}>
          <AddCircleOutlineIcon color="rgba(255, 255, 255, 1)" />
          <TypographyMontserrat500 fontSize={14}>Key</TypographyMontserrat500>
        </LightBlueIconButton> */}
      </Stack>
    </Popover>
  );
};

export default KeyContextModal;
