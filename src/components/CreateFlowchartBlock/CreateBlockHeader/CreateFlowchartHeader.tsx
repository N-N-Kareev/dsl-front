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
import { publishScriptBlockDraftRequest } from "@/src/requests/ScriptBlockDraft/publishScriptBlockDraftRequest";

export const CreateFlowchartHeader = ({
  create,
  name,
  scriptDraftId,
}: {
  create?: boolean;
  name: string;
  scriptDraftId: string;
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
    { id: dashboardId },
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

  const onStorageDataSaveClick = useCallback(() => {
    dispatch(dashboardActions.setCurrentStorage(null));
  }, [dispatch]);

  const handleSave = async () => {
    await publishScriptBlockDraftRequest(scriptDraftId, name);
    router.back();
  };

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
            Flowchart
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
          <Button onClick={() => router.back()} color="secondary">
            Back
          </Button>
          <Button onClick={onStorageDataSaveClick}>Save Data</Button>
        </div>
      ) : (
        <div className="flex gap-3">
          <Button onClick={() => router.back()} color="secondary">
            Back
          </Button>
          <Button disabled={isLoadingCreate} onClick={handleSave}>
            Save Data
          </Button>
        </div>
      )}
    </div>
  );
};
