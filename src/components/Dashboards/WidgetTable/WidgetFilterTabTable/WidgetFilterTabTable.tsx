"use client";

import { CloseIcon, PlusIcon } from "@/assets/icons";
import {
  BigLightBlueButton,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { Switch } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useEffect, useState } from "react";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import {
  IWidgetMappingFilter,
  IWidgetMappings,
} from "@/src/models/IWidgetTemplate";
import { OptionType, Select } from "../../../UI/Select/Select";
import FilterByParameter from "./FilterByParameter";
import FilterByValue from "./FilterByValue";
import FilterByIndex from "./FilterByIndex";
import { store } from "@/src/store/store";
import { updateWidgetDraftMappingAction } from "@/src/store/actions/updateWidgetDraftMappingAction";
import { v4 as uuidv4 } from "uuid";

const WidgetFilterTabTable = ({
  widgetDraftId,
  widgetMapping,
  // filterWidgetMappingId,
  actualMappingIdForSettings,
}: {
  widgetDraftId: string | undefined;
  widgetMapping: IWidgetMappings | null;
  // filterWidgetMappingId: string | undefined;
  actualMappingIdForSettings: string;
}) => {
  const [findWidgetMapping, setFindWidgetMapping] = useState<
    | {
        draftId: string;
        sourceId: string;
        widgetTemplateMappingId: string;
        index: number;
        storageId: string;
        databaseId: string;
        tableName: string;
        columnName: string;
        filterConjunctionType: string;
        filterLastOnly: boolean;
        filterByUserId: boolean;
        filters: IWidgetMappingFilter[];
      }
    | undefined
  >(undefined);

  const [filterConjunctionType, setFilterConjunctionType] = useState<boolean>(
    findWidgetMapping?.filterConjunctionType === "OR",
  );

  const [filterLastOnly, setFilterLastOnly] = useState(
    !!findWidgetMapping?.filterLastOnly,
  );

  const [filterByUserId, setFilterByUserId] = useState(
    !!findWidgetMapping?.filterByUserId,
  );

  const [filterMapping, setFilterMapping] = useState<any>();

  useEffect(() => {
    if (actualMappingIdForSettings) {
      const findMapping = widgetMapping?.mappings.find(
        (i) => i.draftId === actualMappingIdForSettings,
      );
      setFindWidgetMapping(findMapping);
    }
  }, [actualMappingIdForSettings]);

  const filters = [
    { label: "BY_PARAMETER", value: "BY_PARAMETER" },
    { label: "BY_VALUE", value: "BY_VALUE" },
    { label: "BY_INDEX", value: "BY_INDEX" },
  ];

  const [activeFilter, setActiveFilter] = useState<OptionType>({
    label: "",
    value: "",
  });

  useEffect(() => {
    if (filterConjunctionType) {
      setActiveFilter({
        label: filterMapping[0].type,
        value: filterMapping[0].type,
      });
    }
  }, [filterConjunctionType, actualMappingIdForSettings, filterMapping]);

  useEffect(() => {
    if (findWidgetMapping) {
      setFilterConjunctionType(
        findWidgetMapping.filterConjunctionType === "OR",
      );
      setFilterLastOnly(!!findWidgetMapping.filterLastOnly);
      setFilterByUserId(!!findWidgetMapping.filterByUserId);
      setFilterMapping(() => {
        const filters = findWidgetMapping?.filters;

        if (filters && filters.length > 0) {
          return filters.map((item: any) => ({ ...item, id: uuidv4() }));
        }

        if (findWidgetMapping?.filterConjunctionType === "OR") {
          return [{ id: uuidv4(), type: activeFilter }];
        }

        if (filters?.length === 0) {
          return [
            { id: uuidv4(), type: "BY_PARAMETER" },
            { id: uuidv4(), type: "BY_VALUE" },
            { id: uuidv4(), type: "BY_INDEX" },
          ];
        }
      });
    }
  }, [findWidgetMapping, actualMappingIdForSettings]);

  const onFilterConjunctionType = () => {
    setFilterConjunctionType(!filterConjunctionType);
    if (!filterConjunctionType) {
      setFilterMapping([filterMapping[0]]);
    }
  };

  const onFilterLastOnly = () => {
    setFilterLastOnly(!filterLastOnly);
  };

  const onFilterByUserId = () => {
    setFilterByUserId(!filterByUserId);
  };

  const onFilterChange = (option: any) => {
    setActiveFilter(option);
  };

  const onFilterParameterChange = (
    dashboardParameterDraftId: string,
    id: string,
  ) => {
    setFilterMapping((prev: any) => {
      const filtered = prev.filter((fm: any) => fm.id !== id);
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
      const filtered = prev.filter((fm: any) => fm.id !== id);

      return [
        {
          // draftId: widgetMapping?.mappings[0].draftId,
          id: id,
          type: "BY_VALUE",
          compareType: compareType,
          value: value,
        },
        ...filtered,
      ];
    });
  };

  const onFilterIndexChange = (
    compareType: string,
    value: string,
    id: string,
  ) => {
    setFilterMapping((prev: any) => {
      const filtered = prev.filter((fm: any) => fm.id !== id);

      return [
        {
          // draftId: widgetMapping?.mappings[0].draftId,
          id: id,
          type: "BY_INDEX",
          compareType: compareType,
          value: value,
        },
        ...filtered,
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

  const onlyFilterMapping = filterMapping?.filter(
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
              checked={filterConjunctionType}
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
                  id={onlyFilterMapping?.id}
                  dashboardParameterDraftId={
                    onlyFilterMapping?.dashboardParameterDraftId
                  }
                  handleRemoveFilter={handleRemoveFilter}
                  onFilterParameterChange={onFilterParameterChange}
                />
              )}
              {activeFilter.label === "BY_VALUE" && (
                <FilterByValue
                  id={onlyFilterMapping?.id}
                  filterCompareType={onlyFilterMapping?.compareType}
                  filterValue={onlyFilterMapping?.value}
                  handleRemoveFilter={handleRemoveFilter}
                  onFilterValueChange={onFilterValueChange}
                />
              )}
              {activeFilter.label === "BY_INDEX" && (
                <FilterByIndex
                  id={onlyFilterMapping?.id}
                  filterCompareType={onlyFilterMapping?.compareType}
                  filterValue={onlyFilterMapping?.value}
                  handleRemoveFilter={handleRemoveFilter}
                  onFilterIndexChange={onFilterIndexChange}
                />
              )}
            </Stack>
          ) : (
            <Stack gap="23px" direction="column">
              {filterMapping
                ?.filter((i: any) => i.type === "BY_PARAMETER")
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
                ?.filter((i: any) => i.type === "BY_VALUE")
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
                ?.filter((i: any) => i.type === "BY_INDEX")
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
            <Switch checked={filterLastOnly} onChange={onFilterLastOnly} />
          </Stack>
          <Stack
            justifyContent="space-between"
            direction="row"
            alignItems="center"
          >
            <TypographyMontserrat600 fontSize={14}>
              Filter by Token
            </TypographyMontserrat600>
            <Switch checked={filterByUserId} onChange={onFilterByUserId} />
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
                      findWidgetMapping?.storageId,
                      findWidgetMapping?.tableName,
                      findWidgetMapping?.columnName,
                      widgetDraftId,
                      findWidgetMapping?.draftId,
                      filterConjunctionType,
                      filterLastOnly,
                      filterByUserId,
                      [onlyFilterMapping].map(
                        ({ id: _, ...rest }: { id: any; [key: string]: any }) =>
                          rest,
                      ),
                    ),
                  );
                } else {
                  store.dispatch(
                    updateWidgetDraftMappingAction(
                      findWidgetMapping?.storageId,
                      findWidgetMapping?.tableName,
                      findWidgetMapping?.columnName,
                      widgetDraftId,
                      findWidgetMapping?.draftId,
                      filterConjunctionType,
                      filterLastOnly,
                      filterByUserId,
                      filterMapping.map(
                        ({ id: _, ...rest }: { id: any; [key: string]: any }) =>
                          rest,
                      ),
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
