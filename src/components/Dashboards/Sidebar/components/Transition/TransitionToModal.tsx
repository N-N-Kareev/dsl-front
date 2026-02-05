"use client";
import ComponentRepo from "@/public/icons/ComponentRepo.icon";
import CrossWithBorder from "@/public/icons/CrossWithBorder.icon";
import { Select } from "@/src/components/UI/Select/Select";
import { getDashboards } from "@/src/store/actions/getDashboards";
import { DashboardsData } from "@/src/store/counter/dashboardsSlice";
import { State } from "@/src/store/initialState";
import { appActions } from "@/src/store/slices/app.slice";
import { WidgetDraftComponent } from "@/src/store/slices/dashboard.slice";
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
  activeComponent,
  setActiveModalId,
}: {
  activeComponent: WidgetDraftComponent | null;
  setActiveModalId: React.Dispatch<React.SetStateAction<string | null>>;
}) => {
  const dispatch = useDispatch();
  const [departmentId, setDepartmentId] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  const searchParams = useSearchParams();

  useEffect(() => {
    const department = searchParams.get("departmentId");
    if (department) {
      setDepartmentId(department);
    }
  }, [searchParams]);

  useEffect(() => {
    if (departmentId) {
      store.dispatch(
        getDashboards(1, departmentId, undefined, 100, setLoading),
      );
    }
  }, [departmentId]);

  const dashboards: DashboardsData = useSelector(
    (state: State) => state.dashboards,
  );

  const pages =
    dashboards?.content?.map((dashboard) => ({
      label: dashboard.name,
      value: dashboard.id,
    })) ?? [];

  const [activePage, setActivePage] = useState<any>();

  useEffect(() => {
    if (!activeComponent?.targetId) return;
    if (!dashboards?.content?.length) return;

    const dashboard = dashboards.content.find(
      (item) => item.id === activeComponent.targetId,
    );

    if (!dashboard) return;

    const option = {
      label: dashboard.name,
      value: dashboard.id,
    };

    setActivePage(option);
    setActiveModalId(dashboard.id);
  }, [activeComponent, dashboards]);

  const onPageChange = (option: any) => {
    setActivePage(option);
    setActiveModalId(option.value);
  };

  const onCloseClick = () => {
    dispatch(appActions.openTransition(false));
    dispatch(appActions.openTransitionToPage(false));
    dispatch(appActions.openTransitionToModal(false));
    dispatch(appActions.openTransitionParameters(false));
    dispatch(appActions.closeToolbarSettings());
  };

  const openTransitionParameters = () => {
    if (activePage) {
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
        background: "transparent",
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
          onChange={onPageChange}
          options={pages}
          activeOption={activePage}
          placeholder="Select modal"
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
