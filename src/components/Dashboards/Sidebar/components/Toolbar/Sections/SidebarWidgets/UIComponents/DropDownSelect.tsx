import React, { useEffect, useState } from "react";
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

export const DropDownSelect = ({ create }: { create?: boolean }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { createdDashboard, tempDashboard } = useAppSelector(
    (state) => state.dashboard,
  );
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const params = useParams<{ id: string }>();
  const dashboardId = params?.id as string;

  const { data: dashboard } = dashboardsAPI.useGetDashboardByIdQuery({
    id: dashboardId,
  });
  const [deleteDashboard] = dashboardsAPI.useDeleteDashboardByIdMutation();
  const searchParams = useSearchParams();
  const department = searchParams.get("departmentId");
  const [publish] = dashboardsAPI.usePublishDraftMutation();
  const [createDashboard, { isLoading: isLoadingCreate }] =
    dashboardsAPI.useCreateDraftMutation();

  const onUpdateDashboardSubmit = async (values: any) => {
    dispatch(
      dashboardActions.setCreatedDashboard({
        ...createdDashboard,
        ...values,
      }),
    );
  };

  const onDescriptionModalOpen = () => {
    dispatch(
      appActions.setModalContent(
        <DashboardSettingsModal
          initialValues={dashboard || createdDashboard}
          departmentId={department ?? undefined}
          onSubmit={onUpdateDashboardSubmit}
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
            onSubmit={onUpdateDashboardSubmit}
          />,
        ),
      );
    }
  }, [dashboard, createdDashboard, create]);

  const onScaleConfigurationModalOpen = () => {
    dispatch(
      appActions.setModalContent(
        <DashboardGridConfigurationModal
          initialValues={{
            columns: createdDashboard?.columns ?? dashboard?.columns ?? 0,
            rows: createdDashboard?.rows ?? dashboard?.rows ?? 0,
            modalHeight:
              createdDashboard?.modalHeight ?? dashboard?.modalHeight ?? 0,
            modalWidth:
              createdDashboard?.modalWidth ?? dashboard?.modalWidth ?? 0,
          }}
          onSubmit={onUpdateDashboardSubmit}
        />,
      ),
    );
  };

  const onDeleteClick = async () => {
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

  const onAddSliceWidget = () => {
    dispatch(
      appActions.setModalContent(
        <AddSliceWidgetModal department={department} />,
      ),
    );
  };

  return (
    <div className="relative">
      <div
        className="relative z-10"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        <Button icon={DetailedIcon} />
      </div>
      {isOpen && (
        <div
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          className="absolute right-0 top-full px-1.5 py-3 bg-black rounded-lg border border-white border-opacity-10 text-sm min-w-56 z-50"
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
          {!create && (
            <button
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
