"use client";

import ComponentRepo from "@/public/icons/ComponentRepo.icon";
import CrossWithBorder from "@/public/icons/CrossWithBorder.icon";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { getMappingsWidgetDraft } from "@/src/requests/Mapping/getMappingsWidgetDraft";
import { getMetaDescriptionBdRequest } from "@/src/requests/Mapping/getMetaDescriptionBdRequest";
import { appActions } from "@/src/store/slices/app.slice";
import { store } from "@/src/store/store";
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
import { WidgetDraftComponent } from "@/src/store/slices/dashboard.slice";
import { updatingTransmittedParametersRequest } from "@/src/requests/Dashboard/updatingTransmittedParametersRequest";
import { getDashboardParametersAction } from "@/src/store/actions/Dashboard/getDashboardParametersAction";

const TransitionParameters = ({
  activeComponent,
  activePageId,
  activeModalId,
  isTransition,
}: {
  activeComponent: WidgetDraftComponent | null;
  activePageId: string | null;
  activeModalId: string | null;
  isTransition: "OPEN_DASHBOARD" | "POPUP_DASHBOARD" | null;
}) => {
  const dispatch = useDispatch();

  const { dashboardParameters } = useAppSelector((state) => state.dashboard);
  const { toolbar } = useAppSelector((state) => state.common);

  useEffect(() => {
    if (activePageId && !activeModalId) {
      store.dispatch(getDashboardParametersAction(activePageId));
    } else if (activeModalId) {
      store.dispatch(getDashboardParametersAction(activeModalId));
    }
  }, [activePageId, activeModalId]);

  const [parameters, setParameters] = useState(
    dashboardParameters?.content || [],
  );

  useEffect(() => {
    if (dashboardParameters?.content) {
      setParameters(dashboardParameters.content);
    }
  }, [dashboardParameters?.content]);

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

  const [columnNames, setColumnNames] = useState<OptionType[]>([]);

  useEffect(() => {
    const loadColumns = async () => {
      if (!toolbar.settings?.widgetId) return;

      const mappingsResponse = await getMappingsWidgetDraft(
        toolbar.settings.widgetId,
      );

      if (!mappingsResponse?.mappings?.length) return;

      const columnsMap = new Map<string, OptionType>();

      for (const mapping of mappingsResponse.mappings) {
        const db = await getMetaDescriptionBdRequest(
          mapping.storageId,
          mapping.databaseId,
        );

        const table = db.tables.find((t: any) => t.name === mapping.tableName);

        if (!table) continue;

        table.columns
          .filter((column: any) => column.nullable === true)
          .forEach((column: any) => {
            columnsMap.set(column.name, {
              label: column.name,
              value: column.name,
            });
          });
      }

      setColumnNames(Array.from(columnsMap.values()));
    };

    loadColumns();
  }, [toolbar.settings?.widgetId]);

  const onCloseClick = () => {
    dispatch(appActions.openTransition(false));
    dispatch(appActions.openTransitionToPage(false));
    dispatch(appActions.openTransitionToModal(false));
    dispatch(appActions.openTransitionParameters(false));
    dispatch(appActions.closeToolbarSettings());
  };

  const back = () => {
    dispatch(appActions.openTransitionParameters(false));
    dispatch(appActions.openTransitionToPageOrModal(true));
  };

  const parametersForRequest = parameters.map((param) => ({
    dashboardParameterId: param.id,
    columnName: columnSelections[param.id]?.value || "",
  }));

  const saveParameters = async () => {
    if (
      toolbar.settings?.widgetId &&
      activeComponent?.componentId &&
      parametersForRequest &&
      isTransition
    ) {
      if (activePageId) {
        await updatingTransmittedParametersRequest(
          toolbar.settings.widgetId,
          activeComponent.componentId,
          activePageId,
          isTransition,
          parametersForRequest,
          "",
          "",
        );
      }
      if (activeModalId) {
        await updatingTransmittedParametersRequest(
          toolbar.settings.widgetId,
          activeComponent.componentId,
          activeModalId,
          isTransition,
          parametersForRequest,
          "",
          "",
        );
      }
    }
  };

  return (
    <div
      className="p-4 bg-black bg-opacity-50 h-full"
      style={{
        background: "transparent",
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

      {parameters.map((parameter) => (
        <Stack direction="row" gap="6px" key={parameter.id}>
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
          <Box sx={{ width: "100%" }}>
            <Select
              label=""
              onChange={(option) => onColumnNameChange(parameter.id, option)}
              options={columnNames}
              activeOption={columnSelections[parameter.id] || undefined}
              size="sm"
              placeholder="Select column"
            />
          </Box>
        </Stack>
      ))}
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
