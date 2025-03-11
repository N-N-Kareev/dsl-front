import React from "react";
import { DashboardIcon } from "@/assets/icons";
import classNames from "classnames";
import { transformArray } from "@/src/components/Dashboards/Sidebar/components/Toolbar/Sections/helpers";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { storagesAPI } from "@/src/store/api/storagesAPI";
import { dashboardActions } from "@/src/store/slices/dashboard.slice";
import { Group } from "@/src/components/Group/Group";
import { Button } from "@/src/components/UI/Button/Button";
import { useSearchParams } from "next/navigation";

interface DataSectionProps {}

export const DataSection: React.FC<DataSectionProps> = () => {
  const dispatch = useAppDispatch();
  const { order } = useAppSelector((state) => state.common.toolbar);
  const searchParams = useSearchParams();
  const departmentId = searchParams.get("departmentId");

  const { data: storages } = storagesAPI.useGetAllStoragesQuery(
    { departmentId: departmentId ?? "" },
    { skip: !departmentId },
  );

  const storagesWithGroups = storages?.content.filter(
    // @ts-ignore
    (storage: { groupId: any }) => storage.groupId,
  );

  const storagesWithoutGroups = storages?.content.filter(
    // @ts-ignore
    (storage: { groupId: any }) => !storage.groupId,
  );
  const groupedStorages = transformArray(storagesWithGroups ?? []);

  const isOrderGrid = order === "grid";
  const isOrderList = order === "list";

  const onDragStart = (storage: any) => {
    dispatch(dashboardActions.setDraggingStorage(storage));
  };
  const onDragEnd = () => {
    dispatch(dashboardActions.setView("EDIT_WIDGET_DATA"));
    dispatch(dashboardActions.setDraggingStorage(null));
  };

  return (
    <div className={classNames("flex flex-col gap-2 pt-3 pb-5")}>
      <h3
        className="text-center font-semibold text-xs"
        style={{ marginRight: isOrderGrid ? "13px" : "" }}
      >
        Data
      </h3>

      <div
        className="flex flex-col gap-1"
        style={{
          minHeight: "100px",
          maxHeight: isOrderGrid ? "52vh" : "46vh",
          overflowY: "auto",
        }}
      >
        {groupedStorages.map((groupStorage) => (
          <Group
            key={groupStorage.groupId}
            size={isOrderList ? "sm" : "md"}
            isFullWidth={isOrderGrid}
            label={groupStorage.groupName || "unknown"}
          >
            <div
              className={classNames(
                { "items-center": isOrderList },
                "flex flex-col gap-1",
              )}
              style={{
                minHeight: "100px",
                maxHeight: "50vh",
                overflowY: "auto",
              }}
            >
              {groupStorage.storages.map((storage) => (
                <Button
                  key={storage.id}
                  align="left"
                  fontWeight="semibold"
                  color="dark"
                  icon={DashboardIcon}
                  size="sm"
                  fitContent
                  draggable
                  onDragStart={() => onDragStart(storage)}
                  onDragEnd={onDragEnd}
                >
                  {isOrderGrid ? storage.name : undefined}
                </Button>
              ))}
            </div>
          </Group>
        ))}
        {storagesWithoutGroups?.map((storage: any) => (
          <Button
            key={storage.id}
            align="left"
            fontWeight="semibold"
            color="dark"
            icon={DashboardIcon}
            size="sm"
            fitContent
            draggable
            onDragStart={() => onDragStart(storage)}
            onDragEnd={onDragEnd}
          >
            <span className="whitespace-nowrap text-ellipsis overflow-hidden ">
              {storage.name.length > 15
                ? `${storage.name.slice(0, 12)}...`
                : storage.name}
            </span>
          </Button>
        ))}
      </div>
    </div>
  );
};
