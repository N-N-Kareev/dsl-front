import React from 'react';
import {TypographyMontserrat600} from "@/src/styles/muiStyledGlobal";
import classNames from "classnames";
import {ShevronDownIcon} from "@/assets/icons";
import {useBoolean} from "usehooks-ts";
import WidgetTabTable from "@/src/components/Dashboards/WidgetTable/WidgetTabTable";

const WidgetTable = () => {

  const { value: isOpenXAxis, setValue: setXAxis, toggle: toggleXAxis } = useBoolean(true)
  const { value: isOpenYAxis, setValue: setYAxis, toggle: toggleYAxis } = useBoolean(false)
  const { value: isOpenY2Axis, setValue: setY2Axis, toggle: toggleY2Axis } = useBoolean(false)

  const onToggleYAxis = () => {
      setXAxis(false)
      setY2Axis(false)
      toggleYAxis()
  }

  const onToggleY2Axis = () => {
      setYAxis(false)
      setXAxis(false)
      toggleY2Axis()
  }

  const onToggleXAxis = () => {
      setYAxis(false)
      setY2Axis(false)
      toggleXAxis()
  }

  return (
    <div className="flex flex-col gap-y-[4px] max-w-xl w-full">
      <div>
        <button onClick={onToggleXAxis} className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
          <TypographyMontserrat600
            sx={{
              fontSize: '16px'
            }}
          >
            X axis*
          </TypographyMontserrat600>
          <div className={classNames({ '-rotate-90': !isOpenXAxis })}>
            <ShevronDownIcon width={24} height={24} />
          </div>
        </button>
        {isOpenXAxis ? <WidgetTabTable /> : null}
      </div>
     <div>
       <button onClick={onToggleYAxis} className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
         <TypographyMontserrat600
           sx={{
             fontSize: '16px'
           }}
         >
           Y axis
         </TypographyMontserrat600>
         <div className={classNames({ '-rotate-90': !isOpenYAxis })}>
           <ShevronDownIcon width={24} height={24} />
         </div>
       </button>
       {isOpenYAxis ? <WidgetTabTable /> : null}
     </div>
      <div>
        <button onClick={onToggleY2Axis} className="h-[40px] flex items-center justify-between w-full bg-dsl-purple-700 pl-[19px] pr-[11px]">
          <TypographyMontserrat600
            sx={{
              fontSize: '16px'
            }}
          >
            Y axis
          </TypographyMontserrat600>
          <div className={classNames({ '-rotate-90': !isOpenY2Axis })}>
            <ShevronDownIcon width={24} height={24} />
          </div>
        </button>
        {isOpenY2Axis ? <WidgetTabTable /> : null}
      </div>
    </div>
  );
};

export default WidgetTable;
