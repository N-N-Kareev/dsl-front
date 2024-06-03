import React from 'react';
import {BodyValuesSQL, IBODYValues} from "@/src/models/IStorage";
import {TypographyMontserrat600} from "@/src/styles/muiStyledGlobal";
import StorageSql from "@/src/components/Dashboards/StorageTable/StorageSQL";
import {BarChartOutlineIcon, BasketIcon, CheckBoxIcon, FileIcon, StatusIcon} from "@/assets/icons";

interface StorageTableProps {
  type: "DATA" | "TABLE" | "CARD"
}

const tableValues = [
  {
    icon: BarChartOutlineIcon,
    name: 'Product',
    children: [
      {
        icon: BasketIcon,
        name: 'ProductID',
        primary: true,
        type: 'int'
      },
      {
        icon: BasketIcon,
        name: 'Name',
        primary: false,
        type: 'int'
      },
      {
        icon: BasketIcon,
        name: 'Price',
        primary: false,
        type: 'int'
      }
    ]
  },
  {
    icon: BarChartOutlineIcon,
    name: 'OrderLine',
    children: [
      {
        icon: BasketIcon,
        name: 'OrderID',
        primary: false,
        type: 'string'
      },
      {
        icon: BasketIcon,
        name: 'ProductOrderID',
        primary: false,
        type: 'string'
      },
      {
        icon: BasketIcon,
        name: 'Quantity',
        primary: false,
        type: 'string'
      }
    ]
  },
]

export const StorageTable: React.FC<StorageTableProps> = ({ type = 'DATA'}) => {

  let bodyValues = type === "TABLE" ? tableValues : type === 'CARD' ? [
    {
      icon: StatusIcon,
      name: 'Status'
    },
    {
      icon: CheckBoxIcon,
      name: 'Check-box'
    },
    {
      icon: FileIcon,
      name: 'File'
    }
  ] : [
    'Column1',
    'Column2',
    'Column3',
  ]

  return (
    <div className="   max-w-xl w-full">
      <div className="flex flex-col gap-[4px]">
        {bodyValues.map((row, i) => {

          if (typeof row === 'string') {
            return (
              <button
                key={i}
                className="grow flex  items-center text-center h-[64px] px-[18px] bg-dsl-dark/50 rounded text-white"
              >
                <TypographyMontserrat600
                  sx={{fontSize: '12px'}}
                >
                  {row}
                </TypographyMontserrat600>
              </button>
            )
          }
          const Icon = row.icon;

          if (type === 'CARD') {
            return (
              <button
                key={i}
                draggable
                className="grow flex  items-center text-center h-[64px] gap-x-[6px] px-[18px] bg-dsl-dark/50 rounded text-white"
              >
                <Icon width={24} height={24}/>
                <TypographyMontserrat600
                  sx={{fontSize: '12px'}}
                >
                  {row.name}
                </TypographyMontserrat600>
              </button>
            )
          }

          return (
            <StorageSql row={row as BodyValuesSQL} key={i}/>
          )
        })}
      </div>
    </div>
  );
};
