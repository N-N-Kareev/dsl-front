import React from "react";
import { CircularProgress } from "@mui/material";
import { DashboardIcon } from "@/assets/icons";
import { TypographyMontserrat500 } from "@/src/styles/muiStyledGlobal";
import clsx from "clsx";

interface RectSuccessProps {
  width?: number;
  height?: number;
  y?: number;
  x?: number;
  widgetName?: string;
  status?: "success" | "error";
}

const RectLoading = ({
  x = 0,
  width = 400,
  height = 400,
  y = 0,
  status = "success",
  widgetName = "Widget name",
}: RectSuccessProps) => {
  return (
    <div
      className={clsx(
        "absolute bg-custom-linear-gradient border border-solid ",
        status === "success" ? "border-white" : "border-[#EE3124]",
      )}
      style={{
        left: x,
        top: y,
        height,
        width,
      }}
    >
      <div className="h-full w-full flex items-center justify-center relative">
        <svg width={0} height={0}>
          <defs>
            <linearGradient id="my_gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.15)" />
              <stop offset="100%" stopColor="rgba(217, 217, 217, 1)" />
            </linearGradient>
          </defs>
        </svg>
        {status === "success" ? (
          <CircularProgress
            size={100}
            sx={{ "svg circle": { stroke: "url(#my_gradient)" } }}
          />
        ) : null}
        <div className="left-[14px] absolute top-[14px] flex items-center gap-x-[8px]">
          <DashboardIcon color={status === "success" ? "#FFFFFF" : "#BA584F"} />
          <TypographyMontserrat500
            sx={{
              fontSize: "16px",
              color: status === "success" ? "#FFFFFF" : "#BA584F",
            }}
            noWrap
          >
            {widgetName}
          </TypographyMontserrat500>
        </div>
      </div>
    </div>
  );
};

export default RectLoading;
