"use client";
import { PlusIcon } from "@/assets/icons";
import ComponentRepo from "@/public/icons/ComponentRepo.icon";
import { CrossIcon } from "@/public/icons/Cross.icon";
import CrossWithBorder from "@/public/icons/CrossWithBorder.icon";
import { Input } from "@/src/components/UI/Input/Input";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { createDashboardDraftParametersAction } from "@/src/store/actions/createDashboardDraftParametersAction";
import { getDashboardDraftParametersAction } from "@/src/store/actions/getDashboardDraftParametersAction";
import { updateDashboardDraftParametersAction } from "@/src/store/actions/updateDashboardDraftParametersAction";
import { appActions } from "@/src/store/slices/app.slice";
import { store } from "@/src/store/store";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import {
  BigGreyButton,
  BigLightBlueButton,
  IconButtonWithoutBackground,
  TypographyMontserrat500,
} from "@/src/styles/muiStyledGlobal";
import { Box, Stack } from "@mui/system";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { v4 as uuidv4 } from "uuid";

const TransitionParameters = () => {
  const dispatch = useDispatch();

  const { dashboardDraftParameters, tempDashboard } = useAppSelector(
    (state) => state.dashboard,
  );

  useEffect(() => {
    if (tempDashboard?.draftId) {
      store.dispatch(getDashboardDraftParametersAction(tempDashboard?.draftId));
    }
  }, [tempDashboard?.draftId]);

  const onCloseClick = () => {
    dispatch(appActions.openTransition(false));
    dispatch(appActions.closeToolbarSettings());
  };

  const back = () => {
    dispatch(appActions.openTransitionParameters(false));
    dispatch(appActions.openTransitionToPageOrModal(true));
  };

  const [parameterNameOnly, setParameterNameOnly] = useState("");

  const onChangeParameterOnly = (e: React.ChangeEvent<HTMLInputElement>) => {
    setParameterNameOnly(e.target.value);
  };

  const [parameters, setParameters] = useState(
    dashboardDraftParameters?.content || [],
  );

  useEffect(() => {
    if (dashboardDraftParameters?.content) {
      setParameters(dashboardDraftParameters.content);
    }
  }, [dashboardDraftParameters?.content]);

  const saveParameters = () => {
    if (!dashboardDraftParameters) {
      console.log("parameterNameOnly", parameterNameOnly);
      if (tempDashboard?.draftId && parameterNameOnly.length > 0) {
        console.log("dashboardDraftId && parameterNameOnly.length > 0");

        store.dispatch(
          createDashboardDraftParametersAction(
            tempDashboard?.draftId,
            parameterNameOnly,
          ),
        );
        return;
      }
    } else {
      console.log("save many");
      const items = parameters
        .filter((parameter) => parameter.name.trim().length > 0)
        .map((parameter) => ({ name: parameter.name }));
      if (tempDashboard?.draftId) {
        store.dispatch(
          updateDashboardDraftParametersAction(tempDashboard?.draftId, items),
        );
      }
    }
  };

  const addParameter = () => {
    setParameters([...parameters, { name: "", draftId: uuidv4() }]);
  };

  const deleteParameter = (parameterDraftId: string) => {
    setParameters(
      parameters.filter((parameter) => parameter.draftId !== parameterDraftId),
    );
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
      {parameters.length === 0 ? (
        <Stack direction="row" gap="6px">
          <Stack
            direction="row"
            justifyContent="center"
            alignItems="center"
            sx={{
              width: "88px",
              height: "34px",
              borderRadius: "6px",
              background: "rgba(255, 255, 255, 0.1)",
            }}
          >
            <TypographyMontserrat500 fontSize="14px">
              Key1
            </TypographyMontserrat500>
          </Stack>
          <Box
            sx={{
              width: "188px",
            }}
          >
            <Input placeholder="column_name" onChange={onChangeParameterOnly} />
          </Box>

          <LightBlueIconButton>
            <PlusIcon color="white" />
          </LightBlueIconButton>
        </Stack>
      ) : (
        parameters.map((parameter, index) => (
          <Stack direction="row" gap="6px" key={index}>
            <Stack
              direction="row"
              justifyContent="center"
              alignItems="center"
              sx={{
                width: "88px",
                height: "34px",
                borderRadius: "6px",
                background: "rgba(255, 255, 255, 0.1)",
              }}
            >
              <TypographyMontserrat500 fontSize="14px">
                Key{index + 1}
              </TypographyMontserrat500>
            </Stack>
            <Box
              sx={{
                width: "188px",
              }}
            >
              <Input
                placeholder="column_name"
                value={parameter.name}
                onChange={(e) => {
                  const newName = e.target.value;
                  setParameters((prev) =>
                    prev.map((p) =>
                      p.draftId === parameter.draftId
                        ? { ...p, name: newName }
                        : p,
                    ),
                  );
                }}
              />
            </Box>
            {index === parameters.length - 1 ? (
              <LightBlueIconButton onClick={addParameter}>
                <PlusIcon color="white" />
              </LightBlueIconButton>
            ) : (
              <LightBlueIconButton
                onClick={() => deleteParameter(parameter.draftId)}
              >
                <CrossIcon />
              </LightBlueIconButton>
            )}
          </Stack>
        ))
      )}
      {/* <Stack direction="row" gap="6px">
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          sx={{
            width: "88px",
            height: "34px",
            borderRadius: "6px",
            background: "rgba(255, 255, 255, 0.1)",
          }}
        >
          <TypographyMontserrat500 fontSize="14px">
            Key1
          </TypographyMontserrat500>
        </Stack>
        <Box
          sx={{
            width: "188px",
          }}
        >
          <Select
            label=""
            onChange={onParameterChange}
            options={parameters}
            activeOption={activeParameter}
            size="sm"
          />
        </Box>
        <LightBlueIconButton>
          <CrossIcon />
        </LightBlueIconButton>
      </Stack> */}
      <Stack direction="row" justifyContent="end" gap="10px">
        <BigGreyButton onClick={back}>
          <TypographyMontserrat500 fontSize="16px">
            Back
          </TypographyMontserrat500>
        </BigGreyButton>
        <BigLightBlueButton onClick={saveParameters}>
          <TypographyMontserrat500 fontSize="16px">
            Save
          </TypographyMontserrat500>
        </BigLightBlueButton>
      </Stack>
    </div>
  );
};

export default TransitionParameters;
