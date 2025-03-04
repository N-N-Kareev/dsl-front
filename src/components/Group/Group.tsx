import React from "react";
import {
  DuotoneShevronDownIcon,
  DuotoneShevronRightIcon,
} from "@/assets/icons";
import classNames from "classnames";

interface GroupProps {
  label: string;
  children: React.ReactNode;
  isFullWidth?: boolean;
  size?: "sm" | "md";
}

export const Group: React.FC<GroupProps> = ({
  label,
  children,
  isFullWidth = true,
  size = "md",
}) => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);

  const isSmall = size === "sm";
  const isMedium = size === "md";

  const toggleOpen = () => setIsOpen((prev) => !prev);

  return (
    <div>
      <div
        className={classNames(
          { "px-1": isSmall, "px-3": isMedium },
          "cursor-pointer text-xs font-semibold py-1 bg-black flex justify-between items-center rounded",
        )}
        onClick={toggleOpen}
        style={{ backgroundColor: "#10161C80", marginLeft: "1px" }}
      >
        {isFullWidth ? label : null}
        {isOpen ? (
          <DuotoneShevronDownIcon className="transform rotate-90" />
        ) : (
          <DuotoneShevronRightIcon />
        )}
      </div>
      {isOpen ? <div className="mt-1">{children}</div> : null}
    </div>
  );
};
