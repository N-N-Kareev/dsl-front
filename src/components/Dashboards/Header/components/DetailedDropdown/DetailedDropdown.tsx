import React, { useEffect } from "react";
import { DetailedIcon } from "@/assets/icons";
import { DashboardGridConfigurationModal } from "@/src/components/Dashboards/DashboardGridConfigurationModal/DashboardGridConfigurationModal";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
import { appActions } from "@/src/store/slices/app.slice";
import { Button } from "@/src/components/UI/Button/Button";
import { DashboardSettingsModal } from "@/src/components/Modal/DashboardSettingsModal/DashboardSettingsModal";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import { RemoveModal } from "@/src/components/Modal/DashboardsModal/RemoveModal";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { AddSliceWidgetModal } from "@/src/components/Modal/DashboardsModal/AddSliceWidgetModal";
import { addDashboardFile } from "@/src/requests/addDashboardFile";
import { DashboardParametersModal } from "@/src/components/Modal/DashboardsModal/DashboardParametersModal";
import IosShareIcon from "@mui/icons-material/IosShare";
import { store } from "@/src/store/store";
import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";

export const DetailedDropdown = ({
  create,
  dashboardRect,
  setDashboardWidth,
  setDashboardHeight,
  publicOrAutorization,
  setPublicOrAutorization,
}: {
  create?: boolean;
  dashboardWidth: number;
  dashboardHeight: number;
  dashboardRect: DOMRect | null;
  publicOrAutorization: boolean;
  setPublicOrAutorization: React.Dispatch<React.SetStateAction<boolean>>;
  setDashboardWidth: React.Dispatch<React.SetStateAction<number>>;
  setDashboardHeight: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const router = useRouter();
  const { createdDashboard, tempDashboard } = useAppSelector(
    (state) => state.dashboard,
  );
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const params = useParams<{ id: string }>();
  const dashboardId = params?.id as string;
  const transitionParameters = Object.fromEntries(
    Array.from(searchParams.entries()).filter(
      ([key, value]) => key !== "viewMode" && key !== "departmentId",
    ),
  );

  const { data: dashboard } = dashboardsAPI.useGetDashboardByIdQuery({
    id: dashboardId,
    params: transitionParameters,
  });
  const [deleteDashboard] = dashboardsAPI.useDeleteDashboardByIdMutation();
  const department = searchParams.get("departmentId");
  const [publish] = dashboardsAPI.usePublishDraftMutation();
  const [createDashboard, { isLoading: isLoadingCreate }] =
    dashboardsAPI.useCreateDraftMutation();

  const onUpdateDashboardSubmit = async (values: any) => {
    try {
      dispatch(
        dashboardActions.setCreatedDashboard({
          ...createdDashboard,
          name: values.name,
          description: values.description,
          file: values.file,
          groupId: values.groupId,
          columns: values.columns,
          rows: values.rows,
          ...(values.modalWidth && {
            modalWidth: values.modalWidth,
          }),
          ...(values.modalHeight && {
            modalHeight: values.modalHeight,
          }),
          publicAccess: values.publicAccess,
        }),
      );
    } catch (e) {}
  };

  const onDescriptionModalOpen = () => {
    dispatch(
      appActions.setModalContent(
        <DashboardSettingsModal
          initialValues={dashboard || createdDashboard}
          departmentId={department ?? undefined}
          onSubmit={async (values) => {
            if (create) {
              await onUpdateDashboardSubmit({
                ...dashboard,
                ...createdDashboard,
                groupId: values.group?.id ?? null,
                name: values.name ?? "",
                description: values.description ?? "",
                file: values.file ?? null,
              });

              (async (data?: any) => {
                const res = await createDashboard({
                  name: values?.name ?? "",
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

                router.push(
                  sanitizePath(
                    `/dashboards/${res.draftId}?departmentId=${department}`,
                  ),
                );

                await publish({
                  draftId: res.draftId,
                  name: res.name,
                  groupId: createdDashboard?.groupId,
                  description: createdDashboard?.description,
                  columns: res.columns,
                  rows: res.rows,
                });
              })();
            } else {
              await onUpdateDashboardSubmit({
                ...dashboard,
                ...createdDashboard,
                groupId: values.group?.id ?? null,
                name: values.name ?? "",
                description: values.description ?? "",
                file: values.file ?? null,
              });
            }
          }}
        />,
      ),
    );
  };

  useEffect(() => {
    if (create && !tempDashboard) {
      dispatch(
        appActions.setModalContent(
          <DashboardSettingsModal
            initialValues={dashboard || createdDashboard}
            departmentId={department ?? undefined}
            onSubmit={async (values) => {
              if (create) {
                await onUpdateDashboardSubmit({
                  ...dashboard,
                  ...createdDashboard,
                  groupId: values.group?.id ?? null,
                  name: values.name ?? "",
                  description: values.description ?? "",
                  file: values.file ?? null,
                });

                (async (data?: any) => {
                  const res = await createDashboard({
                    name: values?.name ?? "",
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

                  router.push(
                    sanitizePath(
                      `/dashboards/${res.draftId}?departmentId=${department}`,
                    ),
                  );

                  await publish({
                    draftId: res.draftId,
                    name: res.name,
                    groupId: createdDashboard?.groupId,
                    description: createdDashboard?.description,
                    columns: res.columns,
                    rows: res.rows,
                  });
                })();
              } else {
                await onUpdateDashboardSubmit({
                  ...dashboard,
                  ...createdDashboard,
                  groupId: values.group?.id ?? null,
                  name: values.name ?? "",
                  description: values.description ?? "",
                  file: values.file ?? null,
                });
              }
              dispatch(appActions.clearModalContent());
            }}
          />,
        ),
      );
    }
  }, [dashboard, createdDashboard, create]);

  const onScaleConfigurationModalOpen = () => {
    dispatch(
      appActions.setModalContent(
        <DashboardGridConfigurationModal
          publicOrAutorization={publicOrAutorization}
          setPublicOrAutorization={setPublicOrAutorization}
          initialValues={
            dashboard || createdDashboard
              ? {
                  columns: createdDashboard?.columns ?? dashboard?.columns ?? 0,
                  rows: createdDashboard?.rows ?? dashboard?.rows ?? 0,
                  modalHeight:
                    createdDashboard?.modalHeight ??
                    dashboard?.modalHeight ??
                    0,
                  modalWidth:
                    createdDashboard?.modalWidth ?? dashboard?.modalWidth ?? 0,
                }
              : undefined
          }
          onSubmit={(values) => {
            onUpdateDashboardSubmit({
              ...dashboard,
              ...createdDashboard,
              columns: values.columns,
              rows: values.rows,
              ...(values.modalWidth && {
                modalWidth: values.modalWidth,
              }),
              ...(values.modalHeight && {
                modalHeight: values.modalHeight,
              }),
            });
          }}
          setDashboardWidth={setDashboardWidth}
          setDashboardHeight={setDashboardHeight}
        />,
      ),
    );
  };

  const onDeleteClick = async () => {
    const department = searchParams.get("departmentId");

    if (department) {
      dispatch(
        appActions.setModalContent(
          <RemoveModal
            onSuccess={async () => {
              await deleteDashboard(dashboardId);
              router.push(
                sanitizePath(`/dashboards?departmentId=${department}`),
              );
            }}
          />,
        ),
      );
    }
  };

  const onAddSliceWidget = async () => {
    dispatch(
      appActions.setModalContent(
        <AddSliceWidgetModal dashboardRect={dashboardRect} />,
      ),
    );
  };

  const onOpenDashboardParameters = async () => {
    dispatch(
      appActions.setModalContent(
        <DashboardParametersModal dashboardDraftId={tempDashboard?.draftId} />,
      ),
    );
  };

  const onShareClick = async () => {
    try {
      let viewPath = `/dashboard_view/${dashboardId}`;

      const queryParams: Record<string, string> = {};
      const departmentId = searchParams.get("departmentId");
      if (departmentId) queryParams.departmentId = departmentId;

      const queryString = new URLSearchParams(queryParams).toString();
      if (queryString) {
        viewPath += `?${queryString}`;
      }

      const sanitizedPath = sanitizePath(viewPath);
      const fullUrl = `${window.location.protocol}//${window.location.host}${sanitizedPath}`;

      await navigator.clipboard.writeText(fullUrl);

      store.dispatch(
        openSnackBarAction(
          SnackType.success,
          "Dashboard URL copied to clipboard!",
          true,
        ),
      );

      console.log("Copied URL:", fullUrl);
    } catch (error) {
      console.error("Failed to copy URL:", error);

      store.dispatch(
        openSnackBarAction(SnackType.error, "Failed to copy URL", true),
      );
    }
  };

  //это пригодится для первой задачи из допника
  // const routeToDashboardParameters = () => {
  //   router.push(
  //     sanitizePath(
  //       `/dashboards/dashboard_parameters?dashboardId=${dashboard?.id}&departmentId=${department}`,
  //     ),
  //   );
  // };

  const onMouseEnter = () => {
    setIsOpen(true);
  };
  const onMouseLeave = () => {
    setIsOpen(false);
  };

  const onWidgetConstructor = () => {
    router.push(
      sanitizePath(
        `/editor?departmentId=${department}&dashboardId=${dashboardId}`,
      ),
    );
  };

  return (
    <div className="relative z-50">
      <div
        className="relative z-10"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <Button icon={DetailedIcon} />
      </div>
      {isOpen && (
        <div
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="absolute left-0 top-full px-1.5 py-3 bg-black rounded-lg border border-white border-opacity-10 text-sm min-w-56"
        >
          <button
            className="py-3 !px-4 active-option w-full text-left"
            onClick={onDescriptionModalOpen}
          >
            Description
          </button>
          <button
            className="py-3 !px-4 active-option w-full text-left"
            onClick={onScaleConfigurationModalOpen}
          >
            Scale Configuration
          </button>
          <button
            className="py-3 !px-4 active-option w-full text-left"
            onClick={onAddSliceWidget}
          >
            Add Slice Widget
          </button>
          <button
            className="py-3 !px-4 active-option w-full text-left"
            onClick={onWidgetConstructor}
          >
            Show a Components
          </button>
          <button
            className="py-3 !px-4 active-option w-full text-left"
            onClick={onOpenDashboardParameters}
          >
            Dashboard parameters
          </button>
          {/* <button
            className="py-3 !px-4 active-option w-full text-left"
            style={{
              display: "flex",
              justifyContent: "start",
              alignItems: "center",
              gap: "6px",
            }}
            onClick={onShareClick}
          >
            Share
            <IosShareIcon />
          </button> */}
          {!create && (
            <button
              disabled={create}
              className="py-3 !px-4 active-option w-full text-left"
              onClick={onDeleteClick}
            >
              Remove
            </button>
          )}
        </div>
      )}
    </div>
  );
};
