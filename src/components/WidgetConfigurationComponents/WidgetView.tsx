"use client";

import React from "react";
import { WidgetConfigurationHeader } from "./WidgetConfigurationHeader";
import { WidgetConfigurationSidebar } from "./WidgetConfigurationSidebar";
import { WidgetConfigurationConstructor } from "./WidgetConfigurationConstructor";

export const WidgetView = ({
  create,
  name,
}: {
  create?: boolean;
  name: string;
}) => {
  return (
    <div className="flex h-full gap-2">
      <div className="flex flex-col w-full shrink">
        <WidgetConfigurationHeader create={create || false} name={name} />
        <div className="grow h-full">
          <WidgetConfigurationConstructor />
        </div>
      </div>
      <WidgetConfigurationSidebar />
    </div>
  );
};
