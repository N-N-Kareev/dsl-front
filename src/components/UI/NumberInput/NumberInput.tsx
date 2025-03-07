import React from "react";
import { ShevronDownIcon } from "@/assets/icons";

type NumberInputProps = {
  onIncreaseClick?: () => void;
  onDecreaseClick?: () => void;
} & React.InputHTMLAttributes<HTMLInputElement>;
export const NumberInput: React.FC<NumberInputProps> = ({
  onIncreaseClick,
  onDecreaseClick,
  ...props
}) => {
  return (
    <div className="relative">
      <input
        {...props}
        className="w-full border border-transparent active:border-dsl-purple-700 hover:border-dsl-purple-700 px-4 py-2 bg-white bg-opacity-10 rounded-md p-2 text-custom-gray-100 text-xs font-medium outline-none text-white"
      />
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col">
        <button className="-rotate-180" onClick={onIncreaseClick}>
          <ShevronDownIcon width={12} height={12} color="white" />
        </button>
        <button onClick={onDecreaseClick}>
          <ShevronDownIcon width={12} height={12} color="white" />
        </button>
      </div>
    </div>
  );
};
