"use client";

import { CloseIcon, PlusIcon } from "@/assets/icons";
import {
  BigLightBlueButton,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { Switch } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useState } from "react";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { IWidgetMappings } from "@/src/models/IWidgetTemplate";
import { Select } from "../../../UI/Select/Select";
import FilterByParameter from "./FilterByParameter";
import FilterByValue from "./FilterByValue";
import FilterByIndex from "./FilterByIndex";
import { store } from "@/src/store/store";
import { updateWidgetDraftMappingAction } from "@/src/store/actions/updateWidgetDraftMappingAction";
import { v4 as uuidv4 } from "uuid";

const WidgetFilterTabTable = ({
  widgetDraftId,
  widgetMapping,
}: {
  widgetDraftId: string | undefined;
  widgetMapping: IWidgetMappings | null;
}) => {
  const [filterConjunctionType, setFilterConjunctionType] = useState<boolean>(
    widgetMapping?.mappings[0]?.filterConjunctionType &&
      widgetMapping?.mappings[0]?.filterConjunctionType === "OR"
      ? true
      : false,
  );
  const [filterLastOnly, setFilterLastOnly] = useState(
    widgetMapping?.mappings[0].filterLastOnly
      ? widgetMapping?.mappings[0].filterLastOnly
      : false,
  );

  const filters = [
    { label: "BY_PARAMETER", value: "BY_PARAMETER" },
    { label: "BY_VALUE", value: "BY_VALUE" },
    { label: "BY_INDEX", value: "BY_INDEX" },
  ];

  const [activeFilter, setActiveFilter] = useState(filters[0]);

  const [filterMapping, setFilterMapping] = useState<any>(() => {
    const filters = widgetMapping?.mappings?.[0]?.filters;

    if (filters && filters.length > 0) {
      return filters.map((item: any) => ({ ...item, id: uuidv4() }));
    }

    if (filterConjunctionType) {
      return [{ id: uuidv4(), type: activeFilter }];
    }

    return [
      { id: uuidv4(), type: "BY_PARAMETER" },
      { id: uuidv4(), type: "BY_VALUE" },
      { id: uuidv4(), type: "BY_INDEX" },
    ];
  });

  console.log("filterMapping", filterMapping);

  const onFilterConjunctionType = () => {
    setFilterConjunctionType(!filterConjunctionType);
  };

  const onFilterChange = (option: any) => {
    setActiveFilter(option);
  };

  const onFilterParameterChange = (
    dashboardParameterDraftId: string,
    id: string,
  ) => {
    setFilterMapping((prev: any) => {
      // Удаляем старую запись для текущего draftId (селекта)
      const filtered = prev.filter((fm: any) => fm.id !== id);

      // Добавляем новую запись
      return [
        ...filtered,
        {
          id,
          type: "BY_PARAMETER",
          dashboardParameterDraftId,
        },
      ];
    });
  };

  const onFilterValueChange = (
    compareType: string,
    value: string,
    id: string,
  ) => {
    setFilterMapping((prev: any) => {
      // Удаляем старую запись для текущего draftId (селекта)
      const filtered = prev.filter((fm: any) => fm.id !== id);

      // Добавляем новую запись
      return [
        ...filtered,
        {
          // draftId: widgetMapping?.mappings[0].draftId,
          id: id,
          type: "BY_VALUE",
          compareType: compareType,
          value: value,
        },
      ];
    });
  };

  const onFilterIndexChange = (
    compareType: string,
    value: string,
    id: string,
  ) => {
    setFilterMapping((prev: any) => {
      // Удаляем старую запись для текущего draftId (селекта)
      const filtered = prev.filter((fm: any) => fm.id !== id);

      // Добавляем новую запись
      return [
        ...filtered,
        {
          // draftId: widgetMapping?.mappings[0].draftId,
          id: id,
          type: "BY_INDEX",
          compareType: compareType,
          value: value,
        },
      ];
    });
  };

  const handleAddByParameter = () => {
    setFilterMapping((prev: any) => [
      ...prev,
      {
        id: uuidv4(),
        type: "BY_PARAMETER",
      },
    ]);
  };

  const handleAddByValue = () => {
    setFilterMapping((prev: any) => [
      ...prev,
      {
        id: uuidv4(),
        type: "BY_VALUE",
      },
    ]);
  };

  const handleAddByIndex = () => {
    setFilterMapping((prev: any) => [
      ...prev,
      {
        id: uuidv4(),
        type: "BY_INDEX",
      },
    ]);
  };

  const handleRemoveFilter = (id: string) => {
    setFilterMapping((prev: any) =>
      prev.filter((filter: any) => filter.id !== id),
    );
  };

  console.log("filterConjunctionType", filterConjunctionType);

  console.log("widgetMapping", widgetMapping);

  console.log("filterMapping", filterMapping);

  console.log(
    "only parameter draftID",
    filterMapping.filter((i: any) => i.type === "BY_PARAMETER")[0].id,
  );

  console.log(
    "filterConjunctionType",
    widgetMapping?.mappings[0]?.filterConjunctionType,
  );

  console.log("filterLastOnly", widgetMapping?.mappings[0].filterLastOnly);

  const onlyFilterMapping = filterMapping.filter(
    (i: any) => i.type === activeFilter.label,
  )[0];

  return (
    <div className="flex flex-col bg-dsl-dark">
      <Stack gap="23px" direction="column" padding="18px 30px 43px 30px">
        <Stack gap="23px" direction="column">
          <Stack
            justifyContent="space-between"
            direction="row"
            alignItems="center"
          >
            <TypographyMontserrat600 fontSize={14}>
              AND/OR
            </TypographyMontserrat600>
            <Switch
              value={filterConjunctionType}
              onChange={onFilterConjunctionType}
            />
          </Stack>
          {filterConjunctionType ? (
            <Stack gap="23px" direction="column">
              <Select
                onChange={onFilterChange}
                options={filters}
                activeOption={activeFilter}
                size="sm"
              />
              {activeFilter.label === "BY_PARAMETER" && (
                <FilterByParameter
                  id={onlyFilterMapping.id}
                  dashboardParameterDraftId={
                    onlyFilterMapping.dashboardParameterDraftId
                  }
                  handleRemoveFilter={handleRemoveFilter}
                  onFilterParameterChange={onFilterParameterChange}
                />
              )}
              {activeFilter.label === "BY_VALUE" && (
                <FilterByValue
                  id={onlyFilterMapping.id}
                  filterCompareType={onlyFilterMapping.compareType}
                  filterValue={onlyFilterMapping.value}
                  handleRemoveFilter={handleRemoveFilter}
                  onFilterValueChange={onFilterValueChange}
                />
              )}
              {activeFilter.label === "BY_INDEX" && (
                <FilterByIndex
                  id={onlyFilterMapping.id}
                  filterCompareType={onlyFilterMapping.compareType}
                  filterValue={onlyFilterMapping.value}
                  handleRemoveFilter={handleRemoveFilter}
                  onFilterIndexChange={onFilterIndexChange}
                />
              )}
            </Stack>
          ) : (
            <Stack gap="23px" direction="column">
              {filterMapping
                .filter((i: any) => i.type === "BY_PARAMETER")
                .map((i: any, index: number) => (
                  <FilterByParameter
                    key={index}
                    id={i.id}
                    dashboardParameterDraftId={i.dashboardParameterDraftId}
                    onFilterParameterChange={onFilterParameterChange}
                    handleRemoveFilter={handleRemoveFilter}
                  />
                ))}
              <Stack
                justifyContent="center"
                direction="row"
                alignItems="center"
              >
                <LightBlueIconButton
                  sx={{ width: "140px", height: "30px" }}
                  onClick={handleAddByParameter}
                >
                  <PlusIcon color="rgba(255, 255, 255, 1)" />
                </LightBlueIconButton>
              </Stack>
              {filterMapping
                .filter((i: any) => i.type === "BY_VALUE")
                .map((i: any, index: number) => (
                  <FilterByValue
                    key={index}
                    id={i.id}
                    filterCompareType={i.compareType}
                    filterValue={i.value}
                    onFilterValueChange={onFilterValueChange}
                    handleRemoveFilter={handleRemoveFilter}
                  />
                ))}
              <Stack
                justifyContent="center"
                direction="row"
                alignItems="center"
              >
                <LightBlueIconButton
                  sx={{ width: "140px", height: "30px" }}
                  onClick={handleAddByValue}
                >
                  <PlusIcon color="rgba(255, 255, 255, 1)" />
                </LightBlueIconButton>
              </Stack>
              {filterMapping
                .filter((i: any) => i.type === "BY_INDEX")
                .map((i: any, index: number) => (
                  <FilterByIndex
                    key={index}
                    id={i.id}
                    filterCompareType={i.compareType}
                    filterValue={i.value}
                    onFilterIndexChange={onFilterIndexChange}
                    handleRemoveFilter={handleRemoveFilter}
                  />
                ))}
              <Stack
                justifyContent="center"
                direction="row"
                alignItems="center"
              >
                <LightBlueIconButton
                  sx={{ width: "140px", height: "30px" }}
                  onClick={handleAddByIndex}
                >
                  <PlusIcon color="rgba(255, 255, 255, 1)" />
                </LightBlueIconButton>
              </Stack>
            </Stack>
          )}
          <Stack
            justifyContent="space-between"
            direction="row"
            alignItems="center"
          >
            <TypographyMontserrat600 fontSize={14}>
              Get Last
            </TypographyMontserrat600>
            <Switch value={filterLastOnly} onChange={() => setFilterLastOnly} />
          </Stack>
          <Stack
            direction="row"
            justifyContent="end"
            alignItems="center"
            gap="8px"
          >
            <BigLightBlueButton>
              <TypographyMontserrat500 fontSize="16px">
                RUN
              </TypographyMontserrat500>
            </BigLightBlueButton>
            <BigLightBlueButton
              onClick={() => {
                if (filterConjunctionType) {
                  store.dispatch(
                    updateWidgetDraftMappingAction(
                      widgetMapping?.mappings[0].storageId,
                      widgetMapping?.mappings[0].tableName,
                      widgetMapping?.mappings[0].columnName,
                      widgetDraftId,
                      widgetMapping?.mappings[0].draftId,
                      filterConjunctionType,
                      filterLastOnly,
                      [onlyFilterMapping].map(
                        ({ id: _, ...rest }: { id: any; [key: string]: any }) =>
                          rest,
                      ),
                    ),
                  );
                  console.log(
                    widgetMapping?.mappings[0].storageId,
                    widgetMapping?.mappings[0].tableName,
                    widgetMapping?.mappings[0].columnName,
                    widgetDraftId,
                    widgetMapping?.mappings[0].draftId,
                    filterConjunctionType,
                    filterLastOnly,
                    [onlyFilterMapping].map(
                      ({ id: _, ...rest }: { id: any; [key: string]: any }) =>
                        rest,
                    ),
                  );
                } else {
                  store.dispatch(
                    updateWidgetDraftMappingAction(
                      widgetMapping?.mappings[0].storageId,
                      widgetMapping?.mappings[0].tableName,
                      widgetMapping?.mappings[0].columnName,
                      widgetDraftId,
                      widgetMapping?.mappings[0].draftId,
                      filterConjunctionType,
                      filterLastOnly,
                      filterMapping.map(
                        ({ id: _, ...rest }: { id: any; [key: string]: any }) =>
                          rest,
                      ),
                    ),
                  );
                  console.log(
                    widgetMapping?.mappings[0].storageId,
                    widgetMapping?.mappings[0].tableName,
                    widgetMapping?.mappings[0].columnName,
                    widgetDraftId,
                    widgetMapping?.mappings[0].draftId,
                    filterConjunctionType,
                    filterLastOnly,
                    filterMapping.map(
                      ({ id: _, ...rest }: { id: any; [key: string]: any }) =>
                        rest,
                    ),
                  );
                }
              }}
            >
              <TypographyMontserrat500 fontSize="16px">
                SAVE
              </TypographyMontserrat500>
            </BigLightBlueButton>
          </Stack>
        </Stack>
      </Stack>
    </div>
  );
};

export default WidgetFilterTabTable;
