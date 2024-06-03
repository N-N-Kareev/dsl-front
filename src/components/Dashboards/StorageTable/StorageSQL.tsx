import React from 'react';
import {TypographyMontserrat600} from "@/src/styles/muiStyledGlobal";
import {BodyValuesSQL} from "@/src/models/IStorage";
import classNames from "classnames";
import {PrimaryKeyIcon, ShevronDownIcon} from "@/assets/icons";
import {useBoolean} from "usehooks-ts";
import clsx from "clsx";

interface StorageSqlProps {
  row: BodyValuesSQL
}

const StorageSql = ({row}: StorageSqlProps) => {

  const Icon = row.icon;
  const {value: isOpen, toggle: toggleOpen} = useBoolean(true)

  return (
    <div className="flex flex-col gap-y-[4px]">
      <button onClick={toggleOpen}
        className="grow flex relative items-center text-center h-[40px] gap-x-[6px] pl-[42px] pr-[18px] bg-dsl-dark/50 rounded text-white"
      >
        <div className={clsx(
          !isOpen && '-rotate-90',
          'absolute top-[5px] left-[10px]'
        )}>
          <ShevronDownIcon width={18} height={18}/>
        </div>
        <Icon width={24} height={24}/>
        <TypographyMontserrat600
          sx={{fontSize: '16px'}}
        >
          {row.name}
        </TypographyMontserrat600>
      </button>
      {isOpen ? row.children.map(child => {

        const Icon = child.icon;

        return <button
          className="grow flex relative items-center justify-between text-center h-[40px] gap-x-[6px] pl-[62px] pr-[18px] bg-dsl-dark/50 rounded text-white"
        >
          <div className="flex  items-center gap-x-[6px]">
            <Icon width={24} height={24}/>
            <TypographyMontserrat600
              sx={{fontSize: '16px'}}
            >
              {child.name}
            </TypographyMontserrat600>
          </div>
          <div className="flex items-center gap-x-[8px]">
            {
              child?.primary ? <PrimaryKeyIcon/> : null
            }
            <TypographyMontserrat600
              sx={{fontSize: '16px'}}
            >
              {child.type}
            </TypographyMontserrat600>
          </div>
        </button>
      }) : null}
    </div>
  );
};

export default StorageSql;
