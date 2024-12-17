import React, { useState, useCallback, useMemo } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import { Button } from "@/src/components/UI/Button/Button";
import ActiviesModal from "@/src/components/AllModals/ActiviesModal/ActiviesModal";
import { addDashboardFile } from "@/src/requests/addDashboardFile";
import { appActions } from "@/src/store/slices/app.slice";
import { GetOutModal } from "@/src/components/Modal/DashboardsModal/GetOutModal";
import { NameModal } from "@/src/components/Modal/DashboardsModal/NameModal";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { store } from "@/src/store/store";
import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";
import { Box } from "@mui/system";
import {
  IconButtonWithoutBackground,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { CustomCheckbox, SimpleMUIButton } from "@/src/styles/muiButtonStyles";
import { InfoIcon } from "@/public/icons/Info.icon";
import TextLineIcon from "@/public/icons/TextLine.icon";

export const WidgetConfigurationHeader = ({
  create,
  name,
}: {
  create?: boolean;
  name: string;
}) => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const dashboardId = params?.id as string;

  const {
    currentStorage,
    widgets,
    tempWidgets,
    createdDashboard,
    tempDashboard,
    widgetsDeleted,
  } = useAppSelector((state) => state.dashboard);

  const { data: dashboard } = dashboardsAPI.useGetDashboardByIdQuery(
    dashboardId,
    {
      skip: !dashboardId,
    },
  );

  const department = searchParams.get("departmentId");
  const [openActivities, setOpenActivities] = useState<boolean>(false);

  const [updateDraft] = dashboardsAPI.useUpdateDraftMutation();
  const [publish] = dashboardsAPI.usePublishDraftMutation();
  const [createDashboard, { isLoading: isLoadingCreate }] =
    dashboardsAPI.useCreateDraftMutation();
  const [createWidgetDraft] = dashboardsAPI.useCreateWidgetDraftMutation();
  const [updateWidgetDraft] = dashboardsAPI.useUpdateWidgetDraftMutation();
  const [deleteWidgetDraft] = dashboardsAPI.useDeleteWidgetDraftMutation();

  const handleCloseModal = useCallback(() => {
    setOpenActivities(false);
  }, []);

  const onBackClick = useCallback(() => {
    if (department) {
      dispatch(
        appActions.setModalContent(<GetOutModal departmentId={department} />),
      );
    }
  }, [department, dispatch]);

  const onStorageDataSaveClick = useCallback(() => {
    dispatch(dashboardActions.setCurrentStorage(null));
  }, [dispatch]);

  const onSuccessCreateDashboard = useCallback(
    async (data?: any) => {
      const res = await createDashboard({
        name: data?.name ?? createdDashboard?.name ?? "",
        departmentId: department!,
        columns: createdDashboard?.columns || 1,
        rows: createdDashboard?.rows || 1,
      }).unwrap();

      if (createdDashboard?.file) {
        await addDashboardFile(
          createdDashboard?.file,
          res.draftId,
          res.draftId,
        );
      }

      for (const el of widgets) {
        await createWidgetDraft({
          ...el,
          draftId: res.draftId,
          height: el.h,
          width: el.w,
        }).unwrap();
      }

      await publish({
        draftId: res.draftId,
        name: data?.name ?? createdDashboard?.name ?? "",
        groupId: createdDashboard?.groupId,
        description: createdDashboard?.description,
        columns: res.columns,
        rows: res.rows,
      });

      router.push(
        sanitizePath(`/dashboards/${res.draftId}?departmentId=${department}`),
      );

      store.dispatch(
        openSnackBarAction(
          SnackType.success,
          "The dashboard has been created",
          true,
        ),
      );
    },
    [createdDashboard, department, widgets, createDashboard, publish, router],
  );

  const onDashboardSaveClick = useCallback(async () => {
    if (!dashboard || !createdDashboard || !tempDashboard) return;

    const createRes = { ...tempDashboard };

    const updateRes = await updateDraft({
      draftId: createRes.draftId,
      name: createdDashboard.name ?? dashboard.name,
      groupId: createdDashboard.groupId ?? dashboard.groupId,
      description: createdDashboard.description ?? dashboard.description,
      columns: createdDashboard.columns ?? dashboard.columns ?? 1,
      rows: createdDashboard.rows ?? dashboard.rows ?? 1,
    }).unwrap();

    if (createdDashboard?.file) {
      await addDashboardFile(
        createdDashboard?.file,
        dashboard.id,
        updateRes.draftId,
      );
    }

    await publish({
      draftId: updateRes.draftId,
      groupId: createdDashboard.groupId ?? dashboard.groupId,
      name: updateRes.name,
      description: updateRes.description,
      columns: updateRes.columns || 1,
      rows: updateRes.rows || 1,
    }).unwrap();

    dispatch(dashboardActions.setCreatedDashboard(null));

    store.dispatch(
      openSnackBarAction(
        SnackType.success,
        "The dashboard has been saved",
        true,
      ),
    );
  }, [
    createdDashboard,
    dashboard,
    tempDashboard,
    updateDraft,
    publish,
    dispatch,
  ]);

  const onWidgetSaveClick = useCallback(async () => {
    if (
      !dashboard ||
      (!widgets.length && !widgetsDeleted.length) ||
      !tempDashboard
    )
      return;

    const createRes = { ...tempDashboard };

    if (createdDashboard?.file) {
      await addDashboardFile(
        createdDashboard?.file,
        createRes.draftId,
        createRes.draftId,
      );
    }

    const updateRes = await updateDraft({
      draftId: createRes.draftId,
      name: createdDashboard?.name ?? dashboard.name,
      groupId: createdDashboard?.groupId ?? dashboard.groupId,
      description: createdDashboard?.description ?? dashboard.description,
      columns: createdDashboard?.columns ?? dashboard.columns,
      rows: createdDashboard?.rows ?? dashboard.rows,
      ...(createdDashboard?.modalWidth && {
        modalWidth: createdDashboard.modalWidth,
      }),
      ...(createdDashboard?.modalHeight && {
        modalHeight: createdDashboard.modalHeight,
      }),
    }).unwrap();

    for (const deleteId of widgetsDeleted) {
      const find = tempWidgets.find((el) => el.id === deleteId);
      if (find?.sourceId) {
        await deleteWidgetDraft(find.sourceId);
      }
    }

    for (const el of widgets) {
      if (el?.sourceId) {
        await updateWidgetDraft({
          ...el,
          draftId: createRes.draftId,
          height: el.h,
          width: el.w,
        }).unwrap();
      } else {
        await createWidgetDraft({
          ...el,
          draftId: createRes.draftId,
          height: el.h,
          width: el.w,
        }).unwrap();
      }
    }

    await publish({
      draftId: updateRes.draftId,
      groupId: createdDashboard?.groupId ?? dashboard.groupId,
      name: updateRes.name,
      description: updateRes.description,
      columns: updateRes.columns,
      rows: updateRes.rows,
      ...(createdDashboard?.modalWidth && {
        modalWidth: createdDashboard.modalWidth,
      }),
      ...(createdDashboard?.modalHeight && {
        modalHeight: createdDashboard.modalHeight,
      }),
    }).unwrap();

    store.dispatch(
      openSnackBarAction(
        SnackType.success,
        "The dashboard has been saved",
        true,
      ),
    );
  }, [
    createdDashboard,
    dashboard,
    tempDashboard,
    widgets,
    widgetsDeleted,
    updateDraft,
    publish,
    deleteWidgetDraft,
    createWidgetDraft,
    updateWidgetDraft,
  ]);

  const headerTitle = useMemo(() => {
    if (create) {
      return createdDashboard?.name ?? "New Dashboard";
    }
    return dashboard ? (
      dashboard.name
    ) : (
      <Skeleton
        width={200}
        height={40}
        baseColor="#161C23"
        highlightColor="#2e3033"
      />
    );
  }, [create, createdDashboard, dashboard]);

  return (
    <div className="flex justify-between items-center w-full p-10">
      <div className="flex gap-10 items-center">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
          }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "32px" }}>
            {name}
          </TypographyMontserrat500>
          <TypographyMontserrat500 sx={{ fontSize: "16px" }}>
            Widget Configuration
          </TypographyMontserrat500>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <SimpleMUIButton isicon verysmall={false}>
            <TextLineIcon />
          </SimpleMUIButton>
          <CustomCheckbox />
          <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
            Collaboration
          </TypographyMontserrat600>
          <IconButtonWithoutBackground>
            <InfoIcon />
          </IconButtonWithoutBackground>
        </Box>
      </div>
      {currentStorage ? (
        <div className="flex gap-3">
          <Button onClick={onStorageDataSaveClick} color="secondary">
            Back
          </Button>
          <Button onClick={onStorageDataSaveClick}>Save Data</Button>
        </div>
      ) : (
        <div className="flex gap-3">
          <Button onClick={onBackClick} color="secondary">
            Back
          </Button>
          {create ? (
            <Button disabled={isLoadingCreate} onClick={() => router.back()}>
              Save
            </Button>
          ) : widgets?.length || widgetsDeleted?.length || createdDashboard ? (
            <Button
              onClick={
                widgets?.length || widgetsDeleted?.length
                  ? onWidgetSaveClick
                  : onDashboardSaveClick
              }
            >
              Save
            </Button>
          ) : null}
        </div>
      )}
      <ActiviesModal
        openModal={openActivities}
        handleCloseModal={handleCloseModal}
      />
    </div>
  );
};
