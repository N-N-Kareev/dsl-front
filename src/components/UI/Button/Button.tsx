import React, { ReactNode, useEffect, useRef, useState } from "react";
import classNames from "classnames";
import { IconType, ImgType } from "@/src/models/IWidgetTemplate";

export type ButtonProps = {
  icon?: IconType | ImgType;
  children?: string | ReactNode;
  url?: string;
  color?: "primary" | "secondary" | "dark";
  disabled?: boolean;
  active?: boolean;
  size?: "sm" | "md";
  align?: "left" | "center" | "right";
  fitContent?: boolean;
  fontWeight?: "normal" | "semibold" | "bold";
  tooltip?: string; // Новое свойство для tooltip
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
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isHovered && buttonRef.current && tooltipRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      const containerWidth = window.innerWidth;

      if (buttonRect.left < tooltipRect.width / 2) {
        setTooltipPosition("left");
      } else if (buttonRect.right + tooltipRect.width / 2 > containerWidth) {
        setTooltipPosition("right");
      } else {
        setTooltipPosition("center");
      }
    }
  }, [isHovered]);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        {...props}
        className={classNames("flex items-center gap-2 rounded-md", {
          "justify-start text-left": align === "left",
          "justify-center text-center": align === "center",
          "justify-end text-right": align === "right",
          "min-w-32 w-full": !fitContent,
          "p-1 text-sm": size === "sm" || (size === "md" && !children),
          "p-2.5": size === "md" && children,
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
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {url ? (
          <img
            className="text-white h-[32px] w-[32px]"
            src={url}
            alt="icon"
            width={size === "md" ? 32 : 24}
            height={size === "md" ? 32 : 24}
          />
        ) : null}
        {Icon ? (
          <Icon
            className="text-white"
            width={size === "md" ? 32 : 24}
            height={size === "md" ? 32 : 24}
          />
        ) : null}
        {children}
      </button>

      {/* Tooltip */}
      {tooltip && isHovered && (
        <div
          ref={tooltipRef}
          className={classNames(
            "absolute bottom-full mb-2 p-2 bg-gray-800 text-white rounded-md text-xs whitespace-nowrap",
            {
              "left-0 transform -translate-x-8": tooltipPosition === "left", // БОЛЬШЕ СДВИГАЕМ ВЛЕВО
              "right-0 transform translate-x-4": tooltipPosition === "right", // ЧУТЬ ВПРАВО, ЧТОБЫ НЕ ЗАЛАЗИЛО НА КРАЙ
              "left-1/2 transform -translate-x-1/2":
                tooltipPosition === "center",
            },
          )}
          style={{ zIndex: 999 }}
        >
          {tooltip}
        </div>
      )}
    </div>
  );
};
