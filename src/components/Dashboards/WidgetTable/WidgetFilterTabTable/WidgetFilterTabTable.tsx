"use client";

import { PlusIcon } from "@/assets/icons";
import {
  BigLightBlueButton,
  TypographyMontserrat500,
  TypographyMontserrat600,
} from "@/src/styles/muiStyledGlobal";
import { Switch } from "@mui/material";
import { Stack } from "@mui/system";
import React, { useEffect, useState } from "react";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { IWidgetMappings } from "@/src/models/IWidgetTemplate";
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
  actualMappingIdForSettings,
}: {
  widgetDraftId: string | undefined;
  widgetMapping: IWidgetMappings | null;
  actualMappingIdForSettings: string;
}) => {
  const [findWidgetMapping, setFindWidgetMapping] = useState<any>(undefined);

  const [filterConjunctionType, setFilterConjunctionType] =
    useState<boolean>(false);
  const [filterLastOnly, setFilterLastOnly] = useState(false);
  const [filterByUserId, setFilterByUserId] = useState(false);
  const [filterMapping, setFilterMapping] = useState<any[]>([]);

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
    if (!findWidgetMapping) return;

    const isOr = findWidgetMapping.filterConjunctionType === "OR";
    const savedFilters = findWidgetMapping.filters ?? [];

    setFilterConjunctionType(isOr);
    setFilterLastOnly(!!findWidgetMapping.filterLastOnly);
    setFilterByUserId(!!findWidgetMapping.filterByUserId);

    if (savedFilters.length > 0) {
      const mapped = savedFilters.map((f: any) => ({
        ...f,
        id: uuidv4(),
      }));
      setFilterMapping(mapped);

      if (isOr) {
        setActiveFilter({
          label: mapped[0].type,
          value: mapped[0].type,
        });
      }
      return;
    }

    if (isOr) {
      const id = uuidv4();
      setFilterMapping([{ id, type: "BY_PARAMETER" }]);
      setActiveFilter({ label: "BY_PARAMETER", value: "BY_PARAMETER" });
    } else {
      setFilterMapping([]);
    }
  }, [findWidgetMapping]);

  const isEmptyFilter = (f: any) =>
    !f || (!f.dashboardParameterDraftId && !f.compareType && !f.value);

  const onFilterConjunctionType = () => {
    setFilterConjunctionType((prev) => {
      const next = !prev;

      setFilterMapping((current) => {
        if (next) {
          if (current.length === 0) {
            const id = uuidv4();
            setActiveFilter({
              label: "BY_PARAMETER",
              value: "BY_PARAMETER",
            });
            return [{ id, type: "BY_PARAMETER" }];
          }
          return [current[0]];
        }

        if (current.length === 1 && isEmptyFilter(current[0])) {
          return [];
        }

        return current;
      });

      return next;
    });
  };

  const onFilterLastOnly = () => setFilterLastOnly((p) => !p);
  const onFilterByUserId = () => setFilterByUserId((p) => !p);
  const onFilterChange = (option: any) => setActiveFilter(option);

  const onFilterParameterChange = (
    dashboardParameterDraftId: string,
    id: string,
  ) => {
    setFilterMapping((prev) =>
      prev.map((f) =>
        f.id === id
          ? {
              ...f,
              type: "BY_PARAMETER",
              dashboardParameterDraftId: dashboardParameterDraftId || undefined,
            }
          : f,
      ),
    );
  };

  const onFilterValueChange = (
    compareType: string,
    value: string,
    id: string,
  ) => {
    setFilterMapping((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, type: "BY_VALUE", compareType, value } : f,
      ),
    );
  };

  const onFilterIndexChange = (
    compareType: string,
    value: string,
    id: string,
  ) => {
    setFilterMapping((prev) =>
      prev.map((f) =>
        f.id === id ? { ...f, type: "BY_INDEX", compareType, value } : f,
      ),
    );
  };

  const handleAddByParameter = () =>
    setFilterMapping((p) => [...p, { id: uuidv4(), type: "BY_PARAMETER" }]);
  const handleAddByValue = () =>
    setFilterMapping((p) => [...p, { id: uuidv4(), type: "BY_VALUE" }]);
  const handleAddByIndex = () =>
    setFilterMapping((p) => [...p, { id: uuidv4(), type: "BY_INDEX" }]);

  const handleRemoveFilter = (id: string) =>
    setFilterMapping((p) => p.filter((f) => f.id !== id));

  const onlyFilterMapping =
    filterMapping.find((i) => i.type === activeFilter.label) ??
    filterMapping[0];

  const buildFilteredPayload = () => {
    if (filterConjunctionType) {
      if (!onlyFilterMapping || isEmptyFilter(onlyFilterMapping)) {
        return [];
      }
      const { id, ...rest } = onlyFilterMapping;
      return [rest];
    }

    const filtered = filterMapping
      .filter((f) => !isEmptyFilter(f))
      .map(({ id, ...rest }) => rest);

    return filtered.length ? filtered : [];
  };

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
              {filterMapping.filter((i) => i.type === "BY_PARAMETER").length ===
                0 && (
                <TypographyMontserrat600 fontSize={14}>
                  Key Context
                </TypographyMontserrat600>
              )}
              {filterMapping
                .filter((i) => i.type === "BY_PARAMETER")
                .map((i, index) => (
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
              {filterMapping.filter((i) => i.type === "BY_VALUE").length ===
                0 && (
                <TypographyMontserrat600 fontSize={14}>
                  Filter by Value
                </TypographyMontserrat600>
              )}
              {filterMapping
                .filter((i) => i.type === "BY_VALUE")
                .map((i, index) => (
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
              {filterMapping.filter((i) => i.type === "BY_INDEX").length ===
                0 && (
                <TypographyMontserrat600 fontSize={14}>
                  Filter by Index
                </TypographyMontserrat600>
              )}
              {filterMapping
                .filter((i) => i.type === "BY_INDEX")
                .map((i, index) => (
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
                const payload = buildFilteredPayload();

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
                    payload,
                  ),
                );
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
