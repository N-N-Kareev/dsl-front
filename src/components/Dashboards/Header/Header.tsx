import React, {useState} from 'react';
import {DetailedDropdown} from '@/src/components/Dashboards/Header/components/DetailedDropdown/DetailedDropdown';
import {useParams, useRouter, useSearchParams} from 'next/navigation';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import {useAppDispatch, useAppSelector} from "@/src/hooks/typedAsyncThunk";
import {dashboardsAPI} from "@/src/store/api/dashboardsAPI";
import {dashboardActions} from "@/src/store/slices/dashboard.slice";
import {Button} from '@/src/components/UI/Button/Button';
import ActiviesModal from "@/src/components/AllModals/ActiviesModal/ActiviesModal";
import {addDashboardFile} from "@/src/requests/addDashboardFile";
import {appActions} from "@/src/store/slices/app.slice";
import {GetOutModal} from "@/src/components/Modal/DashboardsModal/GetOutModal";
import {NameModal} from "@/src/components/Modal/DashboardsModal/NameModal";
import {sanitizePath} from "@/src/helpers/basePrefix";
import {store} from "@/src/store/store";
import {openSnackBarAction} from "@/src/store/actions/openSnackBar";
import {SnackType} from "@/src/store/counter/snackBarSlice";

export const Header = ({create}: { create?: boolean }) => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams()
  const {
    currentStorage, widgets, tempWidgets, createdDashboard
    , tempDashboard, widgetsDeleted
  } = useAppSelector((state) => state.dashboard);
  const params = useParams<{ id: string }>();
  const dashboardId = params?.id as string;
  const {push} = useRouter()

  const {data: dashboard} = dashboardsAPI.useGetDashboardByIdQuery(dashboardId);
  const {data} = dashboardsAPI.useGetDashboardByIdQuery(params?.id as string);
  const [updateDraft] = dashboardsAPI.useUpdateDraftMutation();
  const [publish] = dashboardsAPI.usePublishDraftMutation();
  const [createDashboard] = dashboardsAPI.useCreateDraftMutation();
  const [createWidgetDraft] = dashboardsAPI.useCreateWidgetDraftMutation();
  const [updateWidgetDraft] = dashboardsAPI.useUpdateWidgetDraftMutation();
  const [deleteWidgetDraft] = dashboardsAPI.useDeleteWidgetDraftMutation();
  const department = searchParams.get('departmentId');
  const [openActivities, setOpenActivities] =
    useState<boolean>(false);

  const onDashboardCreateSaveClick = async () => {

    if (!createdDashboard) {

      if (department) {
        dispatch(
          appActions.setModalContent(
            <NameModal
              departmentId={department} onSuccess={onSuccessCreateDashboard}/>
          )
        )
      }

      return
    }

    await onSuccessCreateDashboard(null)

  };

  const onSuccessCreateDashboard = async (data?: any) => {

    const res = await createDashboard({
      name: data?.name ?? createdDashboard?.name ?? '',
      departmentId: department!,
      columns: createdDashboard?.columns || 1,
      rows: createdDashboard?.rows || 1,
    }).unwrap();

    if (createdDashboard?.file) {
      await addDashboardFile(createdDashboard?.file, res.draftId, res.draftId)
    }

    for (let i = 0; i < widgets.length; i++) {
      const el = widgets[i]

      await createWidgetDraft({
        ...el,
        draftId: res.draftId,
        height: el.h,
        width: el.w,
      }).unwrap()
    }

    await publish({
      draftId: res.draftId,
      name: data?.name ?? createdDashboard?.name ?? '',
      groupId: createdDashboard?.groupId,
      description: createdDashboard?.description,
      columns: res.columns,
      rows: res.rows,
    });

    push(sanitizePath(`/dashboards/${res.draftId}?departmentId=${department}`))

    store.dispatch(
      openSnackBarAction(SnackType.success, 'The dashboard has been created', true)
    );
  }

  const onDashboardSaveClick = async () => {

    if (!dashboard || !createdDashboard || !tempDashboard) return

    const createRes = {...tempDashboard};

    const updateRes = await updateDraft({
      draftId: createRes.draftId,
      name: createdDashboard.name ?? dashboard.name,
      groupId: createdDashboard.groupId ?? dashboard.groupId,
      description: createdDashboard.description ?? dashboard.description,
      columns: createdDashboard.columns ?? dashboard.columns ?? 1,
      rows: createdDashboard.rows ?? dashboard.rows ?? 1,
    }).unwrap();

    if (createdDashboard?.file) {
      await addDashboardFile(createdDashboard?.file, dashboard.id, updateRes.draftId)
    }

    await publish({
      draftId: updateRes.draftId,
      groupId: createdDashboard.groupId ?? dashboard.groupId,
      name: updateRes.name,
      description: updateRes.description,
      columns: updateRes.columns || 1,
      rows: updateRes.rows || 1,
    }).unwrap();

    dispatch(dashboardActions.setCreatedDashboard(null))

    store.dispatch(
      openSnackBarAction(SnackType.success, 'The dashboard has been saved', true)
    );
  };

  const handleCloseModal = () => {
    setOpenActivities(false)
  }

  const onVisibleActivity = () => {
    setOpenActivities(true)
  };

  const onBackClick = () => {

    if (department)
      dispatch(
        appActions.setModalContent(
          <GetOutModal
            departmentId={department}/>
        )
      )

  };

  const onWidgetSaveClick = async () => {

    if (!dashboard || (!widgets.length && !widgetsDeleted.length) || !tempDashboard) return

    const createRes = {...tempDashboard};

    if (createdDashboard?.file) {
      await addDashboardFile(createdDashboard?.file, createRes.draftId, createRes.draftId)
    }

    const updateRes = await updateDraft({
      draftId: createRes.draftId,
      name: createdDashboard?.name ?? dashboard.name,
      groupId: createdDashboard?.groupId ?? dashboard.groupId,
      description: createdDashboard?.description ?? dashboard.description,
      columns: createdDashboard?.columns ?? dashboard.columns,
      rows: createdDashboard?.rows ?? dashboard.rows,
      ...(createdDashboard?.modalWidth
        && {
          modalWidth: createdDashboard.modalWidth
        }),
      ...(createdDashboard?.modalHeight
        && {
          modalHeight: createdDashboard.modalHeight
        }),
    }).unwrap();


    for (let i = 0; i < widgetsDeleted.length; i++) {
      const deleteId = widgetsDeleted[i]

      const find = tempWidgets.find(el => el.id === deleteId)

      if (find?.sourceId) {
        await deleteWidgetDraft(find.sourceId)
      }
    }

    for (let i = 0; i < widgets.length; i++) {
      const el = widgets[i]

      if (el?.sourceId) {

        await updateWidgetDraft({
          ...el,
          draftId: createRes.draftId,
          height: el.h,
          width: el.w,
        }).unwrap()
      } else {
        await createWidgetDraft({
          ...el,
          draftId: createRes.draftId,
          height: el.h,
          width: el.w,
        }).unwrap()
      }
    }

    await publish({
      draftId: updateRes.draftId,
      groupId: createdDashboard?.groupId ?? dashboard.groupId,
      name: updateRes.name,
      description: updateRes.description,
      columns: updateRes.columns,
      ...(createdDashboard?.modalWidth
        && {
          modalWidth: createdDashboard.modalWidth
        }),
      ...(createdDashboard?.modalHeight
        && {
          modalHeight: createdDashboard.modalHeight
        }),
      rows: updateRes.rows,
    }).unwrap();

    store.dispatch(
      openSnackBarAction(SnackType.success, 'The dashboard has been saved', true)
    );

  };

  const onStorageDataSaveClick = () => {
    dispatch(dashboardActions.setCurrentStorage(null));
  };

  return (
    <div className="flex justify-between items-center w-full p-10">
      <div className="flex gap-10 items-center">
        <h1 className="font-medium text-3xl max-w-52">
          {create ? createdDashboard?.name ?? 'New Dashboard' : data ? data.name :
            <Skeleton width={200} height={40} baseColor="#161C23" highlightColor="#2e3033"/>}
        </h1>
        <div>
          <DetailedDropdown create={create}/>
        </div>
      </div>
      {currentStorage ? <div className="flex gap-3">
        <Button onClick={onStorageDataSaveClick} color="secondary">Back</Button>
        <Button
          onClick={onStorageDataSaveClick}>Save Data</Button>
      </div> : <div className="flex gap-3">
        <Button onClick={onVisibleActivity}>Activities</Button>
        <Button onClick={onBackClick} color="secondary">Back</Button>
        {create ? <Button
          onClick={onDashboardCreateSaveClick}>Save</Button> : (widgets?.length || widgetsDeleted?.length) || createdDashboard ? <Button
          onClick={(widgets?.length || widgetsDeleted?.length) ? onWidgetSaveClick : onDashboardSaveClick}>Save</Button> : null}
      </div>}
      <ActiviesModal openModal={openActivities} handleCloseModal={handleCloseModal}/>
    </div>
  );
};
