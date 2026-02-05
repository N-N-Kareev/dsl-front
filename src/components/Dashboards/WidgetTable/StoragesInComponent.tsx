"use client";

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
import EyeIcon from "@/app/(create-script-wizard)/icons/EyeIcon";
import StorageDataModal from "./StorageDataModal";
import { createWidgetMappingActions } from "@/src/store/actions/createWidgetMappingActions";
import { updateWidgetDraftMappingAction } from "@/src/store/actions/updateWidgetDraftMappingAction";
import SettingsIcon from "@mui/icons-material/Settings";
import { getCurrentStorageDbRequest } from "@/src/requests/getCurrentStorageDbRequest";

type FilterBlock = {
  storage?: OptionType;
  table?: OptionType;
  column?: OptionType;
};

type StorageDb = {
  tables: {
    name: string;
    columns: {
      name: string;
      type: string;
      nullable: boolean;
    }[];
  }[];
};

const StoragesInComponent = ({
  types,
  isRequired,
  isMultiple,
  widgetDraftId,
  filterWidgetMappings,
  widgetTemplateMappingId,
  actualMappingIdForSettings,
  setActualMappingIdForSettings,
}: {
  types: string[];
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

  const { data: storages } = storagesAPI.useGetAllStoragesQuery(
    { departmentId: departmentId as string },
    { skip: !departmentId },
  );

  const storageNames: OptionType[] =
    storages?.content.map((s) => ({
      value: s.id,
      label: s.name,
    })) ?? [];

  const [mappings, setMappings] = useState<FilterBlock[]>([
    { storage: undefined, table: undefined, column: undefined },
  ]);

  const [storageDbByStorageId, setStorageDbByStorageId] = useState<
    Record<string, StorageDb | undefined>
  >({});

  const [openStorageData, setOpenStorageData] = useState(false);
  const [activeMapping, setActiveMapping] = useState<{
    storageId: string | undefined;
    databaseId: string | undefined;
    tableName: string | undefined;
    columnName: string | undefined;
  } | null>(null);

  useEffect(() => {
    if (!filterWidgetMappings || !storages?.content) return;

    const mapped = filterWidgetMappings.map((m) => {
      const storage = storages.content.find((s) => s.id === m.storageId);

      return {
        storage: {
          value: m.storageId,
          label: storage?.name ?? "Unknown storage",
        },
        table: { value: m.tableName, label: m.tableName },
        column: { value: m.columnName, label: m.columnName },
      };
    });

    setMappings(mapped);

    filterWidgetMappings.forEach(async (m) => {
      if (storageDbByStorageId[m.storageId]) return;

      const db = await getCurrentStorageDbRequest(m.storageId, m.databaseId);

      setStorageDbByStorageId((prev) => ({
        ...prev,
        [m.storageId]: db,
      }));
    });
  }, [filterWidgetMappings, storages]);

  const handleAddFilter = () => {
    setMappings((prev) => [
      ...prev,
      { storage: undefined, table: undefined, column: undefined },
    ]);
  };

  const handleChangeStorage = async (index: number, value: OptionType) => {
    const updated = [...mappings];
    updated[index] = {
      storage: value,
      table: undefined,
      column: undefined,
    };
    setMappings(updated);

    const storageMeta = storages?.content.find((s) => s.id === value.value);

    if (!storageMeta?.databaseId) {
      return;
    }

    if (storageDbByStorageId[value.value]) {
      return;
    }

    const db = await getCurrentStorageDbRequest(
      value.value,
      storageMeta.databaseId,
    );

    setStorageDbByStorageId((prev) => ({
      ...prev,
      [value.value]: db,
    }));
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

    const existing = filterWidgetMappings?.[index];
    if (!updated[index].storage || !updated[index].table) return;

    if (existing) {
      store.dispatch(
        updateWidgetDraftMappingAction(
          updated[index].storage.value,
          updated[index].table.value,
          value.value,
          widgetDraftId,
          existing.draftId,
          existing.filterConjunctionType === "OR",
          existing.filterLastOnly,
          existing.filterByUserId,
          existing.filters,
        ),
      );
    } else if (widgetDraftId) {
      store.dispatch(
        createWidgetMappingActions(
          widgetTemplateMappingId,
          index,
          updated[index].storage.value,
          updated[index].table.value,
          value.value,
          widgetDraftId,
        ),
      );
    }
  };

  return (
    <div className="flex flex-col bg-dsl-dark pl-[7px] pt-[8px] py-[20px] pr-[15px]">
      <Stack direction="column" alignItems="center" gap="13px">
        {mappings.map((mapping, index) => {
          const currentDb = mapping.storage
            ? storageDbByStorageId[mapping.storage.value]
            : undefined;

          const tableOptions =
            currentDb?.tables.map((t) => ({
              label: t.name,
              value: t.name,
            })) ?? [];

          const currentTable = currentDb?.tables.find(
            (t) => t.name === mapping.table?.value,
          );

          const columnOptions =
            currentTable?.columns
              ?.filter((c) => c.nullable && types.includes(c.type))
              .map((c) => ({ label: c.name, value: c.name })) ?? [];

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
              <Stack direction="column" gap="10px" width="100%">
                <Select
                  activeOption={mapping.storage}
                  onChange={(v) => handleChangeStorage(index, v)}
                  placeholder="storage_name"
                  options={storageNames}
                />
                <Select
                  activeOption={mapping.table}
                  onChange={(v) => handleChangeTable(index, v)}
                  placeholder="table_name"
                  options={tableOptions}
                />
                <Select
                  activeOption={mapping.column}
                  onChange={(v) => handleChangeColumn(index, v)}
                  placeholder="column_name"
                  options={columnOptions}
                />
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
                    (isRequired && mappings.length === 1) ||
                    (isRequired && isMultiple && index === 0)
                  }
                  sx={{
                    width: "30px",
                    height: "30px",
                    background: "rgba(61, 58, 184, 1)",
                  }}
                  onClick={() => {
                    const m = filterWidgetMappings?.[index];
                    if (m?.draftId) {
                      store.dispatch(
                        deleteWidgetDraftMappingAction(
                          widgetDraftId,
                          m.draftId,
                        ),
                      );
                    }
                    setMappings((prev) => prev.filter((_, i) => i !== index));
                  }}
                >
                  <CrossIcon />
                </LightBlueIconButton>
                <Box height="100%" />
                <LightBlueIconButton
                  sx={{ width: "30px", height: "30px" }}
                  onClick={() =>
                    setActualMappingIdForSettings(
                      filterWidgetMappings?.[index]?.draftId ?? "",
                    )
                  }
                >
                  <SettingsIcon sx={{ color: "white" }} />
                </LightBlueIconButton>
                <LightBlueIconButton
                  sx={{ width: "30px", height: "30px" }}
                  onClick={() => {
                    const m = filterWidgetMappings?.[index];
                    if (!m) return;
                    setActiveMapping({
                      storageId: m.storageId,
                      databaseId: m.databaseId,
                      tableName: m.tableName,
                      columnName: m.columnName,
                    });
                    setOpenStorageData(true);
                  }}
                >
                  <EyeIcon color="white" />
                </LightBlueIconButton>
              </Stack>
              {activeMapping && (
                <StorageDataModal
                  open={openStorageData}
                  onClose={() => setOpenStorageData(false)}
                  {...activeMapping}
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
