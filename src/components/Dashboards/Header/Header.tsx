import React, { useState, useCallback, useMemo, useEffect } from "react";
import { DetailedDropdown } from "@/src/components/Dashboards/Header/components/DetailedDropdown/DetailedDropdown";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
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

export const Header = ({
  create,
  dashboardWidth,
  dashboardHeight,
  setDashboardWidth,
  setDashboardHeight,
  dashboardRect,
}: {
  create?: boolean;
  dashboardRect: DOMRect | null;
  dashboardWidth: number;
  dashboardHeight: number;
  setDashboardWidth: React.Dispatch<React.SetStateAction<number>>;
  setDashboardHeight: React.Dispatch<React.SetStateAction<number>>;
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

  const transitionParameters = Object.fromEntries(
    Array.from(searchParams.entries()).filter(
      ([key, value]) => key !== "viewMode" && key !== "departmentId",
    ),
  );

  const { data: dashboard } = dashboardsAPI.useGetDashboardByIdQuery(
    { id: dashboardId, params: transitionParameters },
    {
      skip: !dashboardId,
    },
  );

  const [publicOrAutorization, setPublicOrAutorization] =
    useState<boolean>(true);

  useEffect(() => {
    setPublicOrAutorization(!!dashboard?.publicAccess);
  }, [dashboard]);

  const department = searchParams.get("departmentId");
  const [openActivities, setOpenActivities] = useState<boolean>(false);

  const [updateDraft] = dashboardsAPI.useUpdateDraftMutation();
  const [publish] = dashboardsAPI.usePublishDraftMutation();
  const [createDashboard, { isLoading: isLoadingCreate }] =
    dashboardsAPI.useCreateDraftMutation();
  const [createWidgetDraft] = dashboardsAPI.useCreateWidgetDraftMutation();
  const [createDraftFromDashboard] =
    dashboardsAPI.useCreateDraftFromDashboardMutation();
  const [updateWidgetDraft] = dashboardsAPI.useUpdateWidgetDraftMutation();
  const [deleteWidgetDraft] = dashboardsAPI.useDeleteWidgetDraftMutation();
  const [getWidgetDraft] = dashboardsAPI.useGetWidgetDraftMutation();
  const [getWidgets] = dashboardsAPI.useGetWidgetsMutation();

  const handleCloseModal = useCallback(() => {
    setOpenActivities(false);
  }, []);

  const onVisibleActivity = useCallback(() => {
    setOpenActivities(true);
  }, []);

  const onBackClick = useCallback(() => {
    if (department) {
      dispatch(
        appActions.setModalContent(<GetOutModal departmentId={department} />),
      );
    }
  }, [department, dispatch]);

  const onStorageDataSaveClick = useCallback(async () => {
    dispatch(dashboardActions.setCurrentStorage(null));
    if (tempDashboard && dashboard) {
      await publish({
        draftId: tempDashboard.draftId,
        groupId: tempDashboard.groupId,
        name: tempDashboard.name,
        description: tempDashboard.description,
        columns: tempDashboard.columns,
        rows: tempDashboard.rows,
        publicAccess: publicOrAutorization,
        modalWidth: tempDashboard.modalWidth,
        modalHeight: tempDashboard.modalHeight,
      }).unwrap();
      const updateDashboardDraft = await createDraftFromDashboard({
        sourceId: dashboard.id,
      }).unwrap();
      dispatch(dashboardActions.setTempDashboard(updateDashboardDraft));
      console.log("updateDashboardDraft", updateDashboardDraft);
      const { content } = await getWidgetDraft({
        dashboardId: String(updateDashboardDraft?.draftId),
      }).unwrap();
      const updateWidgets: DashboardWidget[] = content.map((widget) => ({
        id: widget.sourceId,
        x: widget.x,
        y: widget.y,
        w: widget.width,
        h: widget.height,
        name: widget.name,
        sourceId: widget.draftId,
        htmlRootUrl: widget.htmlRootUrl,
        widgetTemplateId: widget.widgetTemplateId,
        type: "INFO_BLOCK",
        preferredWidth: 200,
        preferredHeight: 200,
      }));

      dispatch(dashboardActions.addWidgets(updateWidgets));
    }
  }, [dispatch, tempDashboard, dashboardId, dashboard, publicOrAutorization]);

  const onDashboardCreateSaveClick = useCallback(async () => {
    if (!createdDashboard && department) {
      dispatch(
        appActions.setModalContent(
          <NameModal onSuccess={onSuccessCreateDashboard} />,
        ),
      );
      router.push(sanitizePath(`/dashboards/?departmentId=${department}`));
      return;
    }
    await onSuccessCreateDashboard(null);
  }, [createdDashboard, department, dispatch]);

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

    const createRes = await createDraftFromDashboard({
      sourceId: dashboard.id,
    }).unwrap();

    const updateRes = await updateDraft({
      draftId: createRes.draftId,
      name: createdDashboard.name ?? dashboard.name,
      groupId: createdDashboard.groupId ?? dashboard.groupId,
      description: createdDashboard.description ?? dashboard.description,
      columns: createdDashboard.columns ?? dashboard.columns ?? 1,
      rows: createdDashboard.rows ?? dashboard.rows ?? 1,
      publicAccess: publicOrAutorization,
      modalWidth: createdDashboard.modalWidth ?? dashboard.modalWidth,
      modalHeight: createdDashboard.modalHeight ?? dashboard.modalHeight,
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
      publicAccess: publicOrAutorization,
      modalWidth: updateRes.modalWidth || 0,
      modalHeight: updateRes.modalHeight || 0,
    }).unwrap();

    dispatch(dashboardActions.setCreatedDashboard(null));

    store.dispatch(
      openSnackBarAction(
        SnackType.success,
        "The dashboard has been saved",
        true,
      ),
    );
    // router.push(sanitizePath(`/dashboards/?departmentId=${department}`));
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
      modalWidth: createdDashboard?.modalWidth ?? dashboard.modalWidth,
      modalHeight: createdDashboard?.modalHeight ?? dashboard.modalHeight,
      publicAccess: publicOrAutorization,
    }).unwrap();

    for (const deleteId of widgetsDeleted) {
      const find = tempWidgets.find((el) => el.id === deleteId);
      if (find?.sourceId) {
        await deleteWidgetDraft(find.sourceId);
      }
    }

    const { content } = await getWidgetDraft({
      dashboardId: String(tempDashboard?.draftId),
      //@ts-ignore
      sessionId: tempDashboard.sessionId,
    }).unwrap();

    const updWidgets: DashboardWidget[] = content.map((widget) => {
      const match = widgets.find(
        (w) => w.sourceId === widget.draftId || w.id === widget.sourceId,
      );

      return {
        id: widget.sourceId,
        x: match?.x ?? widget.x,
        y: match?.y ?? widget.y,
        w: match?.w ?? widget.width,
        h: match?.h ?? widget.height,
        name: widget.name,
        sourceId: widget.draftId,
        htmlRootUrl: widget.htmlRootUrl,
        widgetTemplateId: widget.widgetTemplateId,
        type: "INFO_BLOCK",
        preferredWidth: match?.w ?? widget.width ?? 200,
        preferredHeight: match?.h ?? widget.height ?? 200,
      };
    });

    for (const el of updWidgets) {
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
      modalWidth: updateRes.modalWidth || 0,
      modalHeight: updateRes.modalHeight || 0,
      publicAccess: publicOrAutorization,
    }).unwrap();

    store.dispatch(
      openSnackBarAction(
        SnackType.success,
        "The dashboard has been saved",
        true,
      ),
    );
    dispatch(dashboardActions.clearTempDashboard());
    // router.push(sanitizePath(`/dashboards/?departmentId=${department}`));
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
        <h1 className="font-medium text-3xl max-w-52">{headerTitle}</h1>
        <div>
          <DetailedDropdown
            create={create}
            dashboardRect={dashboardRect}
            dashboardWidth={dashboardWidth}
            dashboardHeight={dashboardHeight}
            setDashboardWidth={setDashboardWidth}
            setDashboardHeight={setDashboardHeight}
            publicOrAutorization={publicOrAutorization}
            setPublicOrAutorization={setPublicOrAutorization}
          />
        </div>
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
          <Button onClick={onVisibleActivity}>Activities</Button>
          <Button onClick={onBackClick} color="secondary">
            Back
          </Button>
          {create ? (
            <Button
              disabled={isLoadingCreate}
              onClick={onDashboardCreateSaveClick}
            >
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
