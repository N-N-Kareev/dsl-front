import React from "react";
import { TypographyMontserrat600 } from "@/src/styles/muiStyledGlobal";
import {
  BarChartOutlineIcon,
  BasketIcon,
  ShevronDownIcon,
} from "@/assets/icons";
import { useBoolean } from "usehooks-ts";
import clsx from "clsx";

interface Columns {
  name: string;
  type: string;
  nullable: boolean;
}

interface PrimaryKey {
  name: string;
  autoIncrement: boolean;
}

interface Row {
  name: string;
  columns: Columns[];
  primaryKey: PrimaryKey[];
}

interface StorageSqlProps {
  row: Row;
  draggedItem: any;
  setDraggedItem: React.Dispatch<any>;
}

const StorageSql = ({ row, draggedItem, setDraggedItem }: StorageSqlProps) => {
  const { value: isOpen, toggle: toggleOpen } = useBoolean(true);

  const handleDragStart = (item: any) => {
    setDraggedItem(item);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDraggedItem(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div
      className="flex flex-col gap-y-[4px]"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <button
        onClick={toggleOpen}
        className="grow flex relative items-center text-center h-[40px] gap-x-[6px] pl-[42px] pr-[18px] bg-dsl-dark/50 rounded text-white"
      >
        <div
          className={clsx(
            !isOpen && "-rotate-90",
            "absolute top-[5px] left-[10px]",
          )}
        >
          <ShevronDownIcon width={18} height={18} color="white" />
        </div>
        <BarChartOutlineIcon width={24} height={24} />
        <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
          {row.name}
        </TypographyMontserrat600>
      </button>
      {isOpen
        ? row.columns
            .filter(
              (column) => column.name !== "_id" && column.name !== "_index",
            )
            .map((column, index) => {
              return (
                <button
                  key={index}
                  className="grow flex relative items-center justify-between text-center h-[40px] gap-x-[6px] pl-[62px] pr-[18px] bg-dsl-dark/50 rounded text-white"
                  draggable
                  onDragStart={() => handleDragStart(column)}
                >
                  <div className="flex  items-center gap-x-[6px]">
                    <BasketIcon width={24} height={24} />
                    <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
                      {column.name}
                    </TypographyMontserrat600>
                  </div>
                  <div className="flex items-center gap-x-[8px]">
                    {/* {column?.primary ? <PrimaryKeyIcon /> : null} */}
                    <TypographyMontserrat600 sx={{ fontSize: "16px" }}>
                      {column.type}
                    </TypographyMontserrat600>
                  </div>
                </button>
              );
            })
        : null}
    </div>
  );
};

export default StorageSql;
