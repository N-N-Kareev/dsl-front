"use client";

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Stack } from "@mui/material";
import classNames from "classnames";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

export interface OptionType {
  value: string;
  label: string;
}

interface SelectProps {
  options: OptionType[];
  onChange: (option: OptionType) => void;
  activeOption?: OptionType;
  disabled?: boolean;
  label?: string;
  placeholder?: string;
  className?: string;
  color?: "primary" | "secondary";
  sx?: React.CSSProperties;
}

export const Select: React.FC<SelectProps> = ({
  options,
  activeOption,
  onChange,
  disabled,
  className,
  label,
  placeholder = "Select option...",
  color = "secondary",
  sx,
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const [dropdownPosition, setDropdownPosition] = useState<{
    top: number;
    left: number;
    width: number;
  }>({
    top: 0,
    left: 0,
    width: 0,
  });

  const buttonRef = useRef<HTMLButtonElement>(null);

  const primaryStyles = "bg-dsl-purple-700";
  const secondaryStyles = "bg-white bg-opacity-10";

  const handleSelectOption = (option: OptionType) => {
    console.log("aaa");

    onChange(option);
    // setOpen(false);
  };

  const handleToggleDropdown = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 4,
        left: rect.left + window.scrollX,
        width: rect.width,
      });
    }
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    if (open) {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          buttonRef.current &&
          !buttonRef.current.contains(event.target as Node)
        ) {
          setOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [open]);

  return (
    <Stack spacing={1.5} className={className} sx={{ minWidth: "180px" }}>
      {label && <div className="text-sm font-medium text-white">{label}</div>}
      <Stack
        position="relative"
        sx={{
          opacity: disabled ? 0.5 : 1,
          pointerEvents: disabled ? "none" : "auto",
        }}
      >
        <button
          ref={buttonRef}
          className={classNames(
            "flex items-center justify-between px-4 w-full rounded-md leading-none text-white",
            {
              [primaryStyles]: color === "primary" && !sx?.backgroundColor,
              [secondaryStyles]: color === "secondary" && !sx?.backgroundColor,
            },
          )}
          type="button"
          onClick={handleToggleDropdown}
          style={{ ...sx, padding: "10px 16px" }}
        >
          {activeOption ? activeOption.label : placeholder}

          {open ? (
            <ExpandLessIcon sx={{ color: "white" }} />
          ) : (
            <ExpandMoreIcon sx={{ color: "white" }} />
          )}
        </button>
      </Stack>

      {open &&
        createPortal(
          <Stack
            position="fixed"
            sx={{
              top: dropdownPosition.top,
              left: dropdownPosition.left,
              width: dropdownPosition.width,
              border: "1px solid #333",
              backgroundColor: "black",
              borderRadius: "6px",
              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.5)",
              zIndex: 9999,
              overflow: "hidden",
            }}
          >
            {options.map((option) => (
              <button
                key={option.value}
                className="px-5 py-2 text-sm text-white hover:bg-gray-800 w-full text-left"
                type="button"
                onClick={() => handleSelectOption(option)}
              >
                {option.label}
              </button>
            ))}
          </Stack>,
          document.body,
        )}
    </Stack>
  );
};
