"use client";

import { motion, AnimatePresence, useAnimationControls } from "framer-motion";
import React from "react";
import { IDashboard } from "@/src/models/IDashboard";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import clsx from "clsx";
import { DashboardAnimationDataProvider } from "@/src/components/Dashboards/Dashboard/DashboardAnimationContext";
import { useSearchParams } from "next/navigation";

const PageTransitionEffect = ({
  children,
  start,
  dashboard,
}: {
  children: React.ReactNode;
  dashboard: IDashboard | undefined;
  start?: boolean;
}) => {
  // const { isFullscreenMode } = useAppSelector((state) => state.common);
  const searchParams = useSearchParams();
  const viewMode = searchParams.get("viewMode") === "true";

  const controls = useAnimationControls();

  return (
    <AnimatePresence initial={false} mode="popLayout">
      <motion.div
        className={clsx(
          "w-full flex h-screen bg-custom-linear-gradient overflow-hidden",
          viewMode && "absolute left-0 top-0",
          viewMode && "transform",
        )}
        style={{
          // width: isFullscreenMode && dashboard?.modalWidth ? dashboard?.modalWidth : '100%',
          // height: isFullscreenMode && dashboard?.modalHeight ? dashboard?.modalHeight : '100%'
          width: "100%",
          height: "100%",
        }}
        animate={controls}
        exit="hidden"
        transition={{ ease: "easeInOut", duration: 0.45 }}
      >
        <DashboardAnimationDataProvider value={{ controls }}>
          {children}
        </DashboardAnimationDataProvider>
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransitionEffect;
