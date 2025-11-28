"use client";

import React from "react";
import { AddCircleOutlineIcon, ShevronDownIcon } from "@/assets/icons";
import classNames from "classnames";
import { Button } from "../Button/Button";
import clsx from "clsx";
import CloseIcon from "@mui/icons-material/Close";

export interface OptionType {
  value: string;
  label: string;
}

export interface ExtendableType {
  label: string;
  onClick: () => void;
}

interface EditableSelectProps {
  options: OptionType[];
  onChange?: (option: OptionType) => void;
  onRemove?: (option: OptionType) => void;
  onAddInstance?: () => void;
  activeOption?: OptionType;
  disabled?: boolean;
  size?: "sm" | "md";
  label?: string;
  placeholder?: string;
  className?: string;
  color?: "primary" | "secondary";
  sx?: React.CSSProperties;
}

export const EditableSelect: React.FC<EditableSelectProps> = ({
  options,
  activeOption,
  onChange = () => {},
  onRemove = () => {},
  onAddInstance = () => {},
  disabled,
  size = "md",
  className,
  label,
  placeholder,
  color = "secondary",
  sx,
}: EditableSelectProps) => {
  const isSmall = size === "sm";
  const isMedium = size === "md";

  const [open, setOpen] = React.useState<boolean>(false);

  const primaryStyles = "bg-dsl-purple-700";
  const secondaryStyles = "bg-white bg-opacity-10";

  const onCloseSelect = () => setOpen(false);
  const onChangeSelectOption = (option: OptionType) => {
    onChange(option);
    setOpen(false);
  };
  const onBodyOpenToggle = () => {
    setOpen((prev) => !prev);
  };

  return (
    <div
      className={clsx("flex flex-col gap-1.5", className)}
      style={{ minWidth: "180px" }}
    >
      {label ? <div className="text-sm font-medium">{label}</div> : null}
      <div
        className={classNames(
          { "opacity-50 pointer-events-none": disabled },
          "relative z-30",
        )}
      >
        <button
          className={classNames(
            {
              "rounded-b-md": !open,
              "py-3 text-sm": isMedium,
              "py-1.5 text-xs": isSmall,
              [primaryStyles]: color === "primary",
              [secondaryStyles]: color === "secondary",
            },
            "flex items-center justify-between gap-4 px-4 w-full rounded-t-md leading-none",
          )}
          type="button"
          onClick={onBodyOpenToggle}
        >
          {activeOption
            ? activeOption.label
            : placeholder || "Select option..."}
          <ShevronDownIcon stroke="white" />
        </button>
        {open ? (
          <div
            className="border border-dsl-gray-800 absolute left-0 top-full w-full flex flex-col pt-1 pb-2 bg-black rounded-b-md overflow-hidden"
            style={sx}
          >
            {options.map((option) => (
              <div
                key={option.value}
                className="flex items-center px-5 py-2 text-sm"
              >
                <button
                  className="flex-grow text-left truncate w-3/4 hover:overflow-visible hover:whitespace-nowrap hover:animate-marquee"
                  type="button"
                  onClick={() => onChangeSelectOption(option)}
                >
                  {option.label}
                </button>
                <button
                  type="button"
                  onClick={() => onRemove(option)}
                  className="ml-auto bg-[#3D3AB8] text-white p-1 rounded"
                >
                  <CloseIcon fontSize="small" />
                </button>
              </div>
            ))}
            <div className="px-4 mt-2">
              <Button
                type="button"
                icon={AddCircleOutlineIcon}
                size="sm"
                onClick={onAddInstance}
              >
                Add instance
              </Button>
            </div>
          </div>
        ) : null}
      </div>
      {open ? (
        <div
          className="fixed left-0 top-0 w-screen h-screen z-20"
          onClick={onCloseSelect}
        ></div>
      ) : null}
    </div>
  );
};
