import React, { useEffect } from "react";
import { IStorageTemp } from "@/src/models/IStorage";
import StorageSql from "@/src/components/Dashboards/StorageTable/StorageSQL";
import { BarChartOutlineIcon, BasketIcon } from "@/assets/icons";
import { store } from "@/src/store/store";
import { getCurrentStorageDbAction } from "@/src/store/actions/getCurrentStorageDbAction";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";

interface StorageTableProps {
  type: "DATA" | "TABLE" | "CARD";
  currentStorage: IStorageTemp;
  draggedItem: any;
  setDraggedItem: React.Dispatch<any>;
}

export const StorageTable: React.FC<StorageTableProps> = ({
  type = "DATA",
  draggedItem,
  setDraggedItem,
  currentStorage,
}) => {
  console.log(draggedItem);

  useEffect(() => {
    store.dispatch(
      getCurrentStorageDbAction(currentStorage.id, currentStorage.databaseId),
    );
  }, [currentStorage]);

  const currentStorageDb = useAppSelector(
    (state) => state.dashboard.currentStorageDb,
  );

  return (
    <div className="max-w-xl w-full">
      <div className="flex flex-col gap-[4px]">
        {currentStorageDb?.tables.map((row, index) => (
          <div key={index}>
            <StorageSql row={row} setDraggedItem={setDraggedItem} />
          </div>
        ))}
      </div>
    </div>
  );
};
