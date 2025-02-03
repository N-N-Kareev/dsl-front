import React, { useEffect } from "react";
import { IStorageTemp } from "@/src/models/IStorage";
import StorageSql from "@/src/components/Dashboards/StorageTable/StorageSQL";
import {
  BarChartOutlineIcon,
  BasketIcon,
  CheckBoxIcon,
  FileIcon,
  StatusIcon,
} from "@/assets/icons";
import { store } from "@/src/store/store";
import { getCurrentStorageDbAction } from "@/src/store/actions/getCurrentStorageDbAction";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";

interface StorageTableProps {
  type: "DATA" | "TABLE" | "CARD";
  currentStorage: IStorageTemp;
  draggedItem: any;
  setDraggedItem: React.Dispatch<any>;
}

const tableValues = [
  {
    icon: BarChartOutlineIcon,
    name: "Product",
    children: [
      {
        icon: BasketIcon,
        name: "ProductID",
        primary: true,
        type: "int",
      },
      {
        icon: BasketIcon,
        name: "Name",
        primary: false,
        type: "int",
      },
      {
        icon: BasketIcon,
        name: "Price",
        primary: false,
        type: "int",
      },
    ],
  },
  {
    icon: BarChartOutlineIcon,
    name: "OrderLine",
    children: [
      {
        icon: BasketIcon,
        name: "OrderID",
        primary: false,
        type: "string",
      },
      {
        icon: BasketIcon,
        name: "ProductOrderID",
        primary: false,
        type: "string",
      },
      {
        icon: BasketIcon,
        name: "Quantity",
        primary: false,
        type: "string",
      },
    ],
  },
];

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
            <StorageSql
              row={row}
              setDraggedItem={setDraggedItem}
              draggedItem={draggedItem}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
