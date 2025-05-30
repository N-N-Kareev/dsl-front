"use client";

import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import { CrossIcon } from "@/public/icons/Cross.icon";
import { Stack } from "@mui/system";
import {
  BigLightBlueButton,
  SmallIconButton,
} from "@/src/styles/muiStyledGlobal";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { CustomInput } from "../../common/CustomInput/CustomInput";
import { PlusInCircle } from "@/public/icons/PlusInCircle.icon";
import { store } from "@/src/store/store";
import { getDashboardDraftParametersAction } from "@/src/store/actions/getDashboardDraftParametersAction";
import { deleteDashboardDraftParametersAction } from "@/src/store/actions/deleteDashboardDraftParametersAction";
import { createDashboardDraftParametersAction } from "@/src/store/actions/createDashboardDraftParametersAction";
import SaveAsIcon from "@mui/icons-material/SaveAs";
import { updateParameterDashboardDraftAction } from "@/src/store/actions/Dashboard/updateParameterDashboardDraftAction";

export const DashboardParametersModal = ({
  dashboardDraftId,
}: {
  dashboardDraftId: string | undefined;
}) => {
  const dispatch = useAppDispatch();

  const close = () => {
    dispatch(appActions.clearModalContent());
  };

  const { dashboardDraftParameters } = useAppSelector(
    (state) => state.dashboard,
  );

  const [localParameters, setLocalParameters] = useState<
    { draftId: string; name: string }[]
  >([]);

  const [originalParameters, setOriginalParameters] = useState<
    { draftId: string; name: string }[]
  >([]);

  useEffect(() => {
    if (dashboardDraftId) {
      store.dispatch(getDashboardDraftParametersAction(dashboardDraftId));
    }
  }, [dashboardDraftId]);

  useEffect(() => {
    if (dashboardDraftParameters?.content) {
      const formatted = dashboardDraftParameters.content.map((parameter) => ({
        draftId: parameter.draftId,
        name: parameter.name,
      }));
      setLocalParameters(formatted);
      setOriginalParameters(formatted);
    }
  }, [dashboardDraftParameters]);

  const addParameter = () => {
    setLocalParameters((prev) => [...prev, { draftId: "", name: "" }]);
  };

  const handleNameChange = (index: number, newName: string) => {
    setLocalParameters((prev) =>
      prev.map((param, i) =>
        i === index ? { ...param, name: newName } : param,
      ),
    );
  };

  const removeParameter = (index: number) => {
    setLocalParameters((prev) => prev.filter((_, i) => i !== index));
  };

  const isModified = (parameter: { draftId: string; name: string }) => {
    if (!parameter.draftId) return false;
    const original = originalParameters.find(
      (p) => p.draftId === parameter.draftId,
    );
    return original?.name !== parameter.name;
  };

  return (
    <div
      className="relative z-10 bg-custom-linear-gradient mx-auto p-6 rounded-xl border border-dsl-gray-800 max-w-lg w-full"
      style={{ width: "500px" }}
    >
      <div className="flex justify-between items-center mb-6">
        <div className="font-medium">Dashboard Parameters</div>
        <SmallIconButton onClick={close}>
          <CrossIcon />
        </SmallIconButton>
      </div>

      <Stack
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        gap="12px"
        width="100%"
      >
        {localParameters.map((parameter, index) => (
          <Stack
            key={index}
            flexDirection="row"
            justifyContent="center"
            alignItems="center"
            gap="11px"
            width="100%"
          >
            <CustomInput
              title=""
              value={parameter.name}
              handleChange={(e) => handleNameChange(index, e.target.value)}
              error={false}
              placeholder=""
            />
            <LightBlueIconButton
              onClick={() => {
                if (parameter.draftId) {
                  const original = originalParameters.find(
                    (p) => p.draftId === parameter.draftId,
                  );

                  if (original && original.name !== parameter.name) {
                    store.dispatch(
                      updateParameterDashboardDraftAction(
                        parameter.draftId,
                        parameter.name,
                      ),
                    );
                  } else {
                    store.dispatch(
                      deleteDashboardDraftParametersAction(parameter.draftId),
                    );
                  }
                } else {
                  if (dashboardDraftId && parameter.name) {
                    store.dispatch(
                      createDashboardDraftParametersAction(
                        dashboardDraftId,
                        parameter.name,
                      ),
                    );
                  }
                }

                removeParameter(index);
              }}
            >
              {isModified(parameter) ? (
                <SaveAsIcon />
              ) : parameter.draftId ? (
                <CrossIcon />
              ) : (
                <PlusInCircle />
              )}
            </LightBlueIconButton>
          </Stack>
        ))}
      </Stack>

      <Stack
        width="100%"
        flexDirection="row"
        justifyContent="start"
        alignItems="center"
        paddingTop="25px"
        paddingBottom="13px"
      >
        <BigLightBlueButton
          onClick={addParameter}
          sx={{
            width: "164px",
            height: "34px",
            gap: "10px",
            fontWeight: "400",
          }}
        >
          <PlusInCircle />
          Key
        </BigLightBlueButton>
      </Stack>

      <Stack
        width="100%"
        flexDirection="row"
        justifyContent="end"
        alignItems="center"
      >
        <BigLightBlueButton onClick={close}>Save</BigLightBlueButton>
      </Stack>
    </div>
  );
};
