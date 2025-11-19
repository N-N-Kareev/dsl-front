"use client";
import React, { useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
import { Button } from "@/src/components/UI/Button/Button";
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
import { store } from "@/src/store/store";
import { ScriptDraft } from "@/src/store/counter/scriptDraft";
import { getScriptBlockDraftAction } from "@/src/store/actions/ScriptBlockDraft/getScriptBlockDraftAction";

export const ScriptWizardSubHeader = ({
  name,
  create,
  scriptDraft,
}: {
  name: string;
  create?: boolean;
  scriptDraft: ScriptDraft;
}) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const params = useParams<{ id: string }>();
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

  useEffect(() => {
    if (scriptDraft.scriptBlockDraftId) {
      dispatch(getScriptBlockDraftAction(scriptDraft.scriptBlockDraftId));
    }
  }, [scriptDraft.scriptBlockDraftId]);

  const currentStorage = useAppSelector(
    (state) => state.dashboard.currentStorage,
  );

  const handleSave = async () => {
    try {
      publishScriptBlockDraftRequest(scriptDraft.draftId, name);
      router.back();
    } catch (err) {
      console.error("Error saving script:", err);
    }
  };

  return (
    <div className="flex justify-between items-center w-full p-10">
      <div className="flex gap-10 items-center">
        <Box
          sx={{ display: "flex", flexDirection: "column", alignItems: "start" }}
        >
          <TypographyMontserrat500 sx={{ fontSize: "32px" }}>
            {name}
          </TypographyMontserrat500>
          <TypographyMontserrat500 sx={{ fontSize: "16px" }}>
            Script Wizard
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
          <Button>Save Data</Button>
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
