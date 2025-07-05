import React, { ReactNode, useEffect, useRef, useState } from "react";
import classNames from "classnames";
import { IconType, ImgType } from "@/src/models/IWidgetTemplate";
import { createPortal } from "react-dom";
import Image from "next/image";

export type ButtonProps = {
  icon?: IconType | ImgType;
  children?: string | ReactNode;
  url?: string;
  color?: "primary" | "secondary" | "dark";
  disabled?: boolean;
  active?: boolean;
  size?: "sm" | "md" | "any";
  align?: "left" | "center" | "right";
  fitContent?: boolean;
  fontWeight?: "normal" | "semibold" | "bold";
  tooltip?: string;
  className?: string;
  noPadding?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: React.FC<ButtonProps> = ({
  icon,
  children,
  disabled,
  color = "primary",
  size = "md",
  active = false,
  url,
  align = "center",
  fitContent = false,
  fontWeight = "normal",
  tooltip,
  className,
  noPadding,
  ...props
}) => {
  const isPrimary = color === "primary";
  const isSecondary = color === "secondary";
  const isDark = color === "dark";
  const isSmall = size === "sm";
  const isMedium = size === "md";
  const isNormal = fontWeight === "normal";
  const isSemibold = fontWeight === "semibold";
  const isBold = fontWeight === "bold";

  if (!children && icon) {
    fitContent = true;
  }

  const Icon = icon;
  const [isHovered, setIsHovered] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState<
    "left" | "right" | "center"
  >("center");
  const [tooltipStyle, setTooltipStyle] = useState<{
    top: number;
    left: number;
  } | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isHovered && buttonRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      const tooltipWidth = 80;
      const tooltipHeight = 32;
      const margin = 8;

      let left = buttonRect.left + buttonRect.width / 2 - tooltipWidth / 2;
      let top = buttonRect.top - tooltipHeight - margin;

      if (left < 8) left = 8;
      if (left + tooltipWidth > window.innerWidth - 8) {
        left = window.innerWidth - tooltipWidth - 8;
      }

      if (top < 0) top = buttonRect.bottom + margin;

      setTooltipStyle({ left, top });
    }
  }, [isHovered]);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        {...props}
        className={classNames("flex items-center gap-2 rounded-md text-white", {
          "justify-start text-left": align === "left",
          "justify-center text-center": align === "center",
          "justify-end text-right": align === "right",
          "min-w-32 w-full": !fitContent,
          "p-1 text-sm":
            !noPadding && (size === "sm" || (size === "md" && !children)),
          "p-2.5": !noPadding && size === "md" && children,
          "font-normal": fontWeight === "normal",
          "font-semibold": fontWeight === "semibold",
          "font-bold": fontWeight === "bold",
          "bg-dsl-purple-700 hover:bg-dsl-purple-600 active:bg-dsl-purple-500":
            color === "primary",
          "bg-dsl-gray-600 hover:bg-dsl-gray-500 active:bg-dsl-gray-400":
            color === "secondary",
          "text-dsl-gray-100 bg-black hover:bg-dsl-purple-600 active:bg-dsl-purple-500":
            color === "dark",
          "!bg-dsl-purple-600": active,
          "opacity-50 pointer-events-none": disabled,
          "!min-w-fit": url,
        })}
        onClick={props.onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {url ? (
          <Image
            className="text-white h-[32px] w-[32px] rounded"
            src={url}
            alt="icon"
            width={size === "md" ? 32 : 24}
            height={size === "md" ? 32 : 24}
            unoptimized
          />
        ) : null}
        {Icon ? (
          <Icon
            className="text-white h-[32px] w-[32px"
            width={size === "md" ? 32 : 24}
            height={size === "md" ? 32 : 24}
          />
        ) : null}
        {children}
      </button>

      {/* Tooltip */}
      {tooltip &&
        isHovered &&
        createPortal(
          <div
            className="fixed p-2 bg-gray-800 text-white text-xs rounded-md shadow-lg whitespace-nowrap"
            style={{
              top: tooltipStyle?.top,
              left: tooltipStyle?.left,
              position: "absolute",
              zIndex: 50,
            }}
          >
            {tooltip}
          </div>,
          document.body,
        )}
    </div>
  );
};
