"use client";

import { PlusIcon } from "@/assets/icons";
import ComponentRepo from "@/public/icons/ComponentRepo.icon";
import { CrossIcon } from "@/public/icons/Cross.icon";
import CrossWithBorder from "@/public/icons/CrossWithBorder.icon";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { getMappingsWidgetDraft } from "@/src/requests/Mapping/getMappingsWidgetDraft";
import { getMetaDescriptionBdRequest } from "@/src/requests/Mapping/getMetaDescriptionBdRequest";
import { getDashboardDraftParametersAction } from "@/src/store/actions/getDashboardDraftParametersAction";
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
import { OptionType, Select } from "@/src/components/UI/Select/Select";
import { deleteDashboardDraftParametersAction } from "@/src/store/actions/deleteDashboardDraftParametersAction";
import { WidgetDraftComponent } from "@/src/store/slices/dashboard.slice";
import { updatingTransmittedParametersRequest } from "@/src/requests/Dashboard/updatingTransmittedParametersRequest";

const TransitionParameters = ({
  activeComponent,
  activePageId,
  activeModalId,
  isTransition,
}: {
  activeComponent: WidgetDraftComponent | null;
  activePageId: string | null;
  activeModalId: string | null;
  isTransition: "OPEN_DASHBOARD" | "POPUP_WIDGET" | null;
}) => {
  const dispatch = useDispatch();

  const { dashboardDraftParameters } = useAppSelector(
    (state) => state.dashboard,
  );

  const { toolbar } = useAppSelector((state) => state.common);

  useEffect(() => {
    if (activePageId) {
      store.dispatch(getDashboardDraftParametersAction(activePageId));
    }
  }, [activePageId]);

  const [columnNames, setColumnNames] = useState<OptionType[]>([]);
  const [columnSelections, setColumnSelections] = useState<{
    [dashboardParameterId: string]: OptionType | null;
  }>({});
  const onColumnNameChange = (
    dashboardParameterId: string,
    selectedOption: OptionType | null,
  ) => {
    setColumnSelections((prev) => ({
      ...prev,
      [dashboardParameterId]: selectedOption,
    }));
  };

  useEffect(() => {
    const func = async () => {
      if (toolbar.settings?.widgetId) {
        const mappings = await getMappingsWidgetDraft(
          toolbar.settings?.widgetId,
        );
        if (mappings) {
          const db = await getMetaDescriptionBdRequest(
            mappings.mappings[0].storageId,
            mappings.mappings[0].databaseId,
          );
          const filteredDb = db.tables.filter(
            (table: any) => table.name === mappings.mappings[0].tableName,
          );
          const formattedDb = filteredDb[0].columns
            .filter((column: any) => column.nullable === true)
            .map((i: any) => ({ label: i.name, value: i.name }));
          setColumnNames(formattedDb);
        }
      }
    };
    func();
  }, [toolbar.settings?.widgetId]);

  const onCloseClick = () => {
    dispatch(appActions.openTransition(false));
    dispatch(appActions.closeToolbarSettings());
  };

  const back = () => {
    dispatch(appActions.openTransitionParameters(false));
    dispatch(appActions.openTransitionToPageOrModal(true));
  };

  const [parameters, setParameters] = useState(
    dashboardDraftParameters?.content || [],
  );

  const parametersForRequest = parameters.map((param) => ({
    dashboardParameterId: param.sourceId,
    columnName: columnSelections[param.sourceId]?.value || "",
  }));

  useEffect(() => {
    if (dashboardDraftParameters?.content) {
      setParameters(dashboardDraftParameters.content);
    }
  }, [dashboardDraftParameters?.content]);

  const saveParameters = async () => {
    // if (!dashboardDraftParameters) {
    //   console.log("parameterNameOnly", parameterNameOnly);
    //   if (tempDashboard?.draftId && parameterNameOnly.length > 0) {
    //     console.log("dashboardDraftId && parameterNameOnly.length > 0");
    //     store.dispatch(
    //       createDashboardDraftParametersAction(
    //         tempDashboard?.draftId,
    //         parameterNameOnly,
    //       ),
    //     );
    //     return;
    //   }
    // } else {
    //   console.log("save many");
    //   const items = parameters
    //     .filter((parameter) => parameter.name.trim().length > 0)
    //     .map((parameter) => ({ name: parameter.name }));
    //   if (tempDashboard?.draftId) {
    //     store.dispatch(
    //       updateDashboardDraftParametersAction(tempDashboard?.draftId, items),
    //     );
    //   }
    // }
    if (
      toolbar.settings?.widgetId &&
      activeComponent?.componentId &&
      parametersForRequest &&
      isTransition
    ) {
      if (activePageId) {
        await updatingTransmittedParametersRequest(
          toolbar.settings?.widgetId,
          activeComponent?.componentId,
          activePageId,
          isTransition,
          parametersForRequest,
        );
      }
      if (activeModalId) {
        await updatingTransmittedParametersRequest(
          toolbar.settings?.widgetId,
          activeComponent?.componentId,
          activeModalId,
          isTransition,
          parametersForRequest,
        );
      }
    }
  };

  const addParameter = () => {
    // if (tempDashboard?.draftId && dashboard?.id) {
    //   store.dispatch(
    //     createDashboardDraftParametersAction(
    //       tempDashboard?.draftId,
    //       `Key ${parameters.length + 1}`,
    //     ),
    //   );
    // }
  };

  const deleteParameter = (parameterDraftId: string) => {
    store.dispatch(deleteDashboardDraftParametersAction(parameterDraftId));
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
          <TypographyMontserrat500 fontSize={16}>
            Parameters
          </TypographyMontserrat500>
        </Stack>
        <IconButtonWithoutBackground onClick={onCloseClick}>
          <CrossWithBorder />
        </IconButtonWithoutBackground>
      </Stack>
      {parameters.map((parameter, index) => (
        <Stack direction="row" gap="6px" key={index}>
          <Stack
            direction="row"
            justifyContent="center"
            alignItems="center"
            sx={{
              width: "88px",
              height: "36px",
              borderRadius: "6px",
              background: "rgba(255, 255, 255, 0.1)",
            }}
          >
            <TypographyMontserrat500 fontSize="14px">
              {parameter.name}
            </TypographyMontserrat500>
          </Stack>
          <Box
            sx={{
              width: "188px",
            }}
          >
            <Select
              label=""
              onChange={(option) =>
                onColumnNameChange(parameter.sourceId, option)
              }
              options={columnNames}
              activeOption={columnSelections[parameter.sourceId] || undefined}
              size="sm"
              placeholder="Select column"
            />
          </Box>
          <LightBlueIconButton
            onClick={() => deleteParameter(parameter.draftId)}
          >
            <CrossIcon />
          </LightBlueIconButton>
        </Stack>
      ))}
      <LightBlueIconButton onClick={addParameter}>
        <PlusIcon color="white" />
      </LightBlueIconButton>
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
