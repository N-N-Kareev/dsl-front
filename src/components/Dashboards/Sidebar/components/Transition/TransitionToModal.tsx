"use client";
import ComponentRepo from "@/public/icons/ComponentRepo.icon";
import CrossWithBorder from "@/public/icons/CrossWithBorder.icon";
import { Select } from "@/src/components/UI/Select/Select";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { getWidgets } from "@/src/requests/Dashboard/getWidgets";
import { getDashboards } from "@/src/store/actions/getDashboards";
import { departmentsAPI } from "@/src/store/api/departmentsAPI";
import { widgetsAPI } from "@/src/store/api/widgetsAPI";
import { DashboardsData } from "@/src/store/counter/dashboardsSlice";
import { State } from "@/src/store/initialState";
import { appActions } from "@/src/store/slices/app.slice";
import { store } from "@/src/store/store";
import {
  BigGreyButton,
  BigLightBlueButton,
  IconButtonWithoutBackground,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";
import { Box, Stack } from "@mui/system";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const TransitionToModal = ({
  setActiveModalId,
}: {
  setActiveModalId: React.Dispatch<React.SetStateAction<string | null>>;
}) => {
  const dispatch = useDispatch();
  const [departmentId, setDepartmentId] = useState<string>("");
  const searchParams = useSearchParams();

  useEffect(() => {
    const department = searchParams.get("departmentId");
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  const { data: departments } = departmentsAPI.useGetAllQuery();
  const { data: widgetTemplates } = widgetsAPI.useGetWidgetTemplatesQuery(
    { departmentId: departmentId as string },
    { skip: !departments },
  );

  const modals =
    widgetTemplates?.content.map((dashboard) => ({
      label: dashboard.name,
      value: dashboard.id,
    })) ?? [];

  const [activeModal, setActiveModal] = useState<any>(modals[0]);

  const onModalChange = (option: any) => {
    setActiveModal(option);
    setActiveModalId(option.value);
  };

  const onCloseClick = () => {
    dispatch(appActions.openTransition(false));
    dispatch(appActions.closeToolbarSettings());
  };

  const openTransitionParameters = () => {
    if (activeModal) {
      dispatch(appActions.openTransitionToModal(false));
      dispatch(appActions.openTransitionParameters(true));
    }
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
