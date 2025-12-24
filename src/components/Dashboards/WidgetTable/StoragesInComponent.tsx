import { Box, Stack } from "@mui/system";
import React, { useEffect, useState } from "react";
import { OptionType, Select } from "../../UI/Select/Select";
import { BigLightBlueButton } from "@/src/styles/muiStyledGlobal";
import { LightBlueIconButton } from "@/src/styles/muiButtonStyles";
import { store } from "@/src/store/store";
import { deleteWidgetDraftMappingAction } from "@/src/store/actions/deleteWidgetMappingAction";
import { CrossIcon } from "@/public/icons/Cross.icon";
import { IWidgetMappingFilter } from "@/src/models/IWidgetTemplate";
import { storagesAPI } from "@/src/store/api/storagesAPI";
import { useSearchParams } from "next/navigation";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import EyeIcon from "@/app/(create-script-wizard)/icons/EyeIcon";
import StorageDataModal from "./StorageDataModal";
import { createWidgetMappingActions } from "@/src/store/actions/createWidgetMappingActions";
import { updateWidgetDraftMappingAction } from "@/src/store/actions/updateWidgetDraftMappingAction";
import SettingsIcon from "@mui/icons-material/Settings";

const StoragesInComponent = ({
  isRequired,
  isMultiple,
  widgetDraftId,
  filterWidgetMappings,
  widgetTemplateMappingId,
  actualMappingIdForSettings,
  setActualMappingIdForSettings,
}: {
  isRequired: boolean;
  isMultiple: boolean;
  widgetDraftId: string | undefined;
  widgetTemplateMappingId: string;
  filterWidgetMappings:
    | {
        draftId: string;
        widgetTemplateMappingId: string;
        index: number;
        storageId: string;
        tableName: string;
        columnName: string;
        filterConjunctionType: string;
        filterLastOnly: boolean;
        filterByUserId: boolean;
        filters: IWidgetMappingFilter[];
        databaseId: string;
      }[]
    | undefined;
  actualMappingIdForSettings: string;
  setActualMappingIdForSettings: React.Dispatch<React.SetStateAction<string>>;
}) => {
  const searchParams = useSearchParams();
  const departmentId = searchParams.get("departmentId");

  const { currentStorageDb } = useAppSelector((state) => state.dashboard);

  const { data: storages } = storagesAPI.useGetAllStoragesQuery(
    { departmentId: departmentId as string },
    { skip: !departmentId },
  );

  const storageNames: OptionType[] =
    storages?.content.map((storage) => ({
      value: storage.id,
      label: storage.name,
    })) ?? [];

  type FilterBlock = {
    storage?: OptionType;
    table?: OptionType;
    column?: OptionType;
  };

  const [mappings, setMappings] = useState<FilterBlock[]>([
    { storage: undefined, table: undefined, column: undefined },
  ]);

  const [openStorageData, setOpenStorageData] = useState(false);
  const [activeMapping, setActiveMapping] = useState<{
    storageId?: string;
    databaseId?: string;
    tableName?: string;
    columnName?: string;
  } | null>(null);

  useEffect(() => {
    if (
      mappings.length > 1 ||
      (mappings[0]?.storage && mappings[0]?.table && mappings[0]?.column)
    ) {
      return;
    }

    if (filterWidgetMappings && storages?.content) {
      const mappedFilters: FilterBlock[] = filterWidgetMappings.map(
        (mapItem) => {
          const storage = storages.content.find(
            (s) => s.id === mapItem.storageId,
          );

          return {
            storage: mapItem.storageId
              ? {
                  value: mapItem.storageId,
                  label: storage?.name || "Unknown storage",
                }
              : undefined,
            table: mapItem.tableName
              ? { value: mapItem.tableName, label: mapItem.tableName }
              : undefined,
            column: mapItem.columnName
              ? { value: mapItem.columnName, label: mapItem.columnName }
              : undefined,
          };
        },
      );

      setMappings(mappedFilters);
    } else {
      setMappings([
        { storage: undefined, table: undefined, column: undefined },
      ]);
    }
  }, [filterWidgetMappings, storages]);

  const handleAddFilter = () => {
    setMappings([
      ...mappings,
      { storage: undefined, table: undefined, column: undefined },
    ]);
  };

  const handleChangeStorage = (index: number, value: OptionType) => {
    const updated = [...mappings];
    updated[index].storage = value;
    updated[index].table = undefined;
    updated[index].column = undefined;
    // const databaseId = storages?.content.find(
    //   (storage) => storage.id === value.value,
    // )?.databaseId;
    // store.dispatch(getCurrentStorageDbAction(value.value, databaseId));
    setMappings(updated);
  };

  const handleChangeTable = (index: number, value: OptionType) => {
    const updated = [...mappings];
    updated[index].table = value;
    updated[index].column = undefined;
    setMappings(updated);
  };

  const handleChangeColumn = (index: number, value: OptionType) => {
    const updated = [...mappings];
    updated[index].column = value;
    setMappings(updated);

    const existingMapping = filterWidgetMappings?.[index];

    if (!updated[index].storage || !updated[index].table) return;

    if (existingMapping) {
      store.dispatch(
        updateWidgetDraftMappingAction(
          updated[index].storage.value,
          updated[index].table?.value,
          value.value,
          widgetDraftId,
          existingMapping.draftId,
          existingMapping.filterConjunctionType === "OR" ? true : false,
          existingMapping.filterLastOnly,
          existingMapping.filterByUserId,
          existingMapping.filters,
        ),
      );
    } else {
      if (widgetDraftId) {
        store.dispatch(
          createWidgetMappingActions(
            widgetTemplateMappingId,
            index,
            updated[index].storage.value,
            updated[index].table?.value,
            value.value,
            widgetDraftId,
          ),
        );
      }
    }
  };

  return (
    <div className="flex flex-col bg-dsl-dark pl-[7px] pt-[8px] py-[20px] pr-[15px]">
      <Stack
        direction="column"
        alignItems="center"
        justifyContent="start"
        gap="13px"
      >
        {mappings?.map((mapping, index) => {
          const actualMapping = filterWidgetMappings?.[index];
          const tableOptions: OptionType[] =
            currentStorageDb?.tables.map((t) => ({
              label: t.name,
              value: t.name,
            })) ?? [];

          const currentTable = currentStorageDb?.tables.find(
            (t) => t.name === mapping.table?.value,
          );
          const columnOptions: OptionType[] =
            currentTable?.columns
              ?.filter((col) => col.nullable)
              .map((col) => ({ label: col.name, value: col.name })) ?? [];
          return (
            <Stack
              key={index}
              direction="row"
              justifyContent="space-between"
              gap="14px"
              height="100%"
              sx={{
                backgroundColor: "rgba(255, 255, 255, 0.15)",
                padding: "6px 10px 20px 18px",
                width: "100%",
                borderRadius: "6px",
              }}
            >
              <Stack
                direction="column"
                gap="10px"
                width="100%"
                alignItems="center"
              >
                <Stack direction="column" gap="10px" width="100%">
                  <Select
                    activeOption={mapping.storage}
                    onChange={(value) => handleChangeStorage(index, value)}
                    placeholder="storage_name"
                    options={storageNames}
                  />
                  <Select
                    activeOption={mapping.table}
                    onChange={(value) => handleChangeTable(index, value)}
                    placeholder="table_name"
                    options={tableOptions}
                  />
                  <Select
                    activeOption={mapping.column}
                    onChange={(value) => handleChangeColumn(index, value)}
                    placeholder="column_name"
                    options={columnOptions}
                  />
                </Stack>
              </Stack>
              <Stack
                direction="column"
                alignItems="center"
                justifyContent="space-between"
                height="164px"
                gap="10px"
              >
                <LightBlueIconButton
                  disabled={
                    (isRequired && mappings.length == 1) ||
                    (isRequired && isMultiple && index === 0)
                  }
                  sx={{
                    width: "30px",
                    height: "30px",
                    background: "rgba(61, 58, 184, 1)",
                  }}
                  onClick={() => {
                    const mappingToDelete = filterWidgetMappings?.[index];

                    if (mappingToDelete?.draftId) {
                      store.dispatch(
                        deleteWidgetDraftMappingAction(
                          widgetDraftId,
                          mappingToDelete.draftId,
                        ),
                      );
                      setMappings((prev) => prev.filter((_, i) => i !== index));
                    } else {
                      setMappings((prev) => prev.filter((_, i) => i !== index));
                    }
                  }}
                >
                  <CrossIcon />
                </LightBlueIconButton>
                <Box height="100%"></Box>
                <LightBlueIconButton
                  sx={{ width: "30px", height: "30px" }}
                  onClick={() => {
                    setActualMappingIdForSettings(
                      filterWidgetMappings?.[index].draftId ?? "",
                    );
                    console.log(
                      "actualMappingIdForSettings",
                      actualMappingIdForSettings,
                    );
                  }}
                >
                  <SettingsIcon sx={{ color: "white" }} />
                </LightBlueIconButton>
                <LightBlueIconButton
                  sx={{ width: "30px", height: "30px" }}
                  onClick={() => {
                    const originalMapping = filterWidgetMappings?.[index];
                    if (originalMapping) {
                      setActiveMapping({
                        storageId: originalMapping.storageId,
                        databaseId: originalMapping.databaseId,
                        tableName: originalMapping.tableName,
                        columnName: originalMapping.columnName,
                      });
                      setOpenStorageData(true);
                    }
                  }}
                >
                  <EyeIcon color="white" />
                </LightBlueIconButton>
              </Stack>
              {activeMapping && (
                <StorageDataModal
                  open={openStorageData}
                  onClose={() => setOpenStorageData(false)}
                  storageId={activeMapping.storageId}
                  databaseId={activeMapping.databaseId}
                  tableName={activeMapping.tableName}
                  columnName={activeMapping.columnName}
                />
              )}
            </Stack>
          );
        })}
        <BigLightBlueButton
          disabled={!isMultiple && mappings.length > 0}
          sx={{ height: "30px" }}
          onClick={handleAddFilter}
        >
          +
        </BigLightBlueButton>
      </Stack>
    </div>
  );
};

export default StoragesInComponent;
