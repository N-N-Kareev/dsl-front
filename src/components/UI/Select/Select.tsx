"use client";

import React from "react";
import { AddCircleOutlineIcon, ShevronDownIcon } from "@/assets/icons";
import classNames from "classnames";
import { Button } from "../Button/Button";
import clsx from "clsx";

export interface OptionType {
  value: string;
  label: string;
}

export interface ExtendableType {
  label: string;
  onClick: () => void;
}

interface SelectProps {
  options: OptionType[];
  onChange?: (option: OptionType) => void;
  activeOption?: OptionType;
  disabled?: boolean;
  size?: "sm" | "md";
  label?: string;
  placeholder?: string;
  extendable?: ExtendableType;
  className?: string;
  color?: "primary" | "secondary";
  sx?: React.CSSProperties;
}

export const Select: React.FC<SelectProps> = ({
  options,
  activeOption,
  onChange = () => {},
  disabled,
  size = "md",
  className,
  label,
  placeholder,
  extendable,
  color = "secondary",
  sx,
}: SelectProps) => {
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
      {label ? (
        <div className="text-sm font-medium text-white">{label}</div>
      ) : null}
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
            "flex items-center justify-between  gap-4 px-4  w-full rounded-t-md leading-none text-white",
          )}
          type="button"
          onClick={onBodyOpenToggle}
        >
          {activeOption
            ? // @ts-ignore
              activeOption?.name ?? activeOption.label
            : placeholder
              ? placeholder
              : "Select option..."}
          <ShevronDownIcon stroke="white" color="white" />
        </button>
        {open ? (
          <div
            className="border border-dsl-gray-800 absolute left-0 top-full w-full flex flex-col pt-1 pb-2 bg-black rounded-b-md overflow-hidden"
            style={{
              // maxHeight: "300px",
              // overflowY: "auto",
              ...sx,
            }}
          >
            {options.map((option) => {
              return (
                <button
                  className={classNames(
                    {
                      "py-2": isSmall,
                      "py-3": isMedium,
                    },
                    "active-option flex !px-5 text-sm",
                  )}
                  type="button"
                  key={option.value + option.label}
                  onClick={() => {
                    onChangeSelectOption(option);
                  }}
                >
                  {option.label}
                </button>
              );
            })}
            {extendable ? (
              <div className="px-4 mt-2">
                <Button
                  type="button"
                  icon={AddCircleOutlineIcon}
                  size="sm"
                  onClick={extendable.onClick}
                >
                  {extendable.label}
                </Button>
              </div>
            ) : null}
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
