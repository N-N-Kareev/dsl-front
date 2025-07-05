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
import { IStorage } from "@/src/models/IStorage";

const MockStorages: IStorage[] = [
  {
    id: "1",
    type: "SQL",
    name: "Main Database",
    databaseId: "db_001",
    lastModifiedTimestamp: "2025-03-15T12:30:00Z",
    lastModifiedById: "user_123",
    createdTimestamp: "2025-01-10T09:15:00Z",
    createdById: "user_001",
    lastModifiedByName: "Alice Johnson",
    logoUrl: "https://example.com/logo1.png",
    createdByName: "Bob Smith",
    groupId: "group_01",
    groupName: "Finance Team",
  },
  {
    id: "2",
    type: "NoSQL",
    name: "User Profiles",
    databaseId: "db_002",
    lastModifiedTimestamp: "2025-03-14T16:45:00Z",
    lastModifiedById: "user_456",
    createdTimestamp: "2025-02-05T11:00:00Z",
    createdById: "user_002",
    lastModifiedByName: "Charlie Davis",
    logoUrl: "https://example.com/logo2.png",
    createdByName: "Emma Watson",
  },
  {
    id: "3",
    type: "GraphDB",
    name: "Social Network Data",
    databaseId: "db_003",
    lastModifiedTimestamp: "2025-03-12T08:20:00Z",
    lastModifiedById: "user_789",
    createdTimestamp: "2025-01-20T14:30:00Z",
    createdById: "user_003",
    lastModifiedByName: "David Brown",
    logoUrl: "https://example.com/logo3.png",
    createdByName: "Sophia Miller",
    groupId: "group_02",
    groupName: "Social Team",
  },
  {
    id: "4",
    type: "Time-Series",
    name: "IoT Sensor Data",
    databaseId: "db_004",
    lastModifiedTimestamp: "2025-03-10T10:10:00Z",
    lastModifiedById: "user_321",
    createdTimestamp: "2025-01-15T13:50:00Z",
    createdById: "user_004",
    lastModifiedByName: "Olivia Wilson",
    logoUrl: "https://example.com/logo4.png",
    createdByName: "Liam Martinez",
  },
];

interface DataSectionProps {
  onOpenSidebar: (id: string) => void;
}

export const DataSection: React.FC<DataSectionProps> = ({ onOpenSidebar }) => {
  const dispatch = useAppDispatch();
  const { order } = useAppSelector((state) => state.common.toolbar);
  const searchParams = useSearchParams();
  const departmentId = searchParams.get("departmentId");

  const { data: storages } = storagesAPI.useGetAllStoragesQuery(
    { departmentId: departmentId ?? "" },
    { skip: !departmentId },
  );

  const storagesWithGroups: IStorage[] | undefined = storages?.content.filter(
    // @ts-ignore
    (storage: { groupId: any }) => storage.groupId,
  );

  const storagesWithoutGroups = storages?.content.filter(
    // @ts-ignore
    (storage: { groupId: any }) => !storage.groupId,
  );
  const groupedStorages = transformArray(
    //MOCK DATA!!!:::
    storagesWithGroups?.length ? storagesWithGroups : MockStorages,
  );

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
        // style={{
        //   minHeight: "100px",
        //   maxHeight: isOrderGrid ? "52vh" : "46vh",
        //   overflowY: "auto",
        // }}
        style={{ marginRight: isOrderGrid ? "14px" : "" }}
      >
        {groupedStorages.map((groupStorage) => (
          <Group
            key={groupStorage.groupId}
            size={"md"}
            // isFullWidth={isOrderGrid}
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
                  onClick={() => onOpenSidebar(storage.id)}
                  tooltip={isOrderGrid ? storage.name : undefined}
                >
                  {isOrderGrid ? undefined : storage.name}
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
            onClick={() => onOpenSidebar(storage.id)}
            tooltip={isOrderGrid ? storage.name : undefined}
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
