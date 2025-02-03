import React, { useState } from "react";
import { StorageTable } from "@/src/components/Dashboards/StorageTable/StorageTable";
import { databaseAPI } from "@/src/store/api/databaseAPI";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import WidgetTable from "@/src/components/Dashboards/WidgetTable/WidgetTable";
import { Box } from "@mui/system";

interface EditWidgetDataProps {
  widgetName: string;
}

export const EditWidgetData: React.FC<EditWidgetDataProps> = ({
  widgetName,
}) => {
  const { currentStorage, tempWidgets, dashboard } = useAppSelector(
    (state) => state.dashboard,
  );

  const [draggedItem, setDraggedItem] = useState<any | null>(null);

  const [openMenu, setOpenMenu] = useState<boolean>(false);

  //
  // const { data: dbStructure } = databaseAPI.useGetDatabaseQuery(
  //   {
  //     databaseId: currentStorage?.databaseId as string,
  //     storageId: currentStorage?.id as string,
  //   },
  //   {
  //     skip: !currentStorage,
  //   }
  // );
  const { data: tableData } = databaseAPI.useGetTableDataQuery(
    {
      databaseId: currentStorage?.databaseId as string,
      storageId: currentStorage?.id as string,
    },
    {
      skip: !currentStorage,
    },
  );

  return (
    <div className="flex h-full gap-1" style={{ zIndex: "1000" }}>
      {currentStorage ? (
        <div className="basis-1/2 relative flex items-center justify-center p-3 h-full bg-black bg-opacity-50">
          <div className="absolute left-3 top-3">
            <h2 className="text-base font-medium mb-0.5">
              {currentStorage.name}
            </h2>
            <p className="text-xs font-medium">Storage section</p>
          </div>
          <StorageTable
            // @ts-ignore
            type={currentStorage?.type || "Data"}
            currentStorage={currentStorage}
            draggedItem={draggedItem}
            setDraggedItem={setDraggedItem}
          />
        </div>
      ) : null}
      <div className="basis-1/2 flex flex-col p-3 h-full bg-black bg-opacity-50 overflow-y-scroll gap-5">
        <div className="left-3 top-3">
          <h2 className="text-base font-medium mb-0.5">{widgetName}</h2>
          <p className="text-xs font-medium">Widget section</p>
        </div>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: openMenu ? "start" : "center",
            width: "100%",
            height: "calc(100vh - 360px)",
            overflowY: "scroll",
          }}
        >
          <WidgetTable
            openMenu={openMenu}
            setOpenMenu={setOpenMenu}
            draggedItem={draggedItem}
            setDraggedItem={setDraggedItem}
            currentStorage={currentStorage}
          />
        </Box>
      </div>
    </div>
  );
};
