"use client";

import React from "react";
import { CreateFlowchartHeader } from "./CreateBlockHeader/CreateFlowchartHeader";
import { Sidebar } from "./CreateBlockSidebar/CreateBlockSidebar";
import { Block } from "./Blockt/Block";

export const CreateFlowchartBlockView = ({
  create,
  name,
}: {
  create?: boolean;
  name: string;
}) => {
  return (
    <div className="flex h-full gap-2">
      <div className="flex flex-col w-full shrink">
        <CreateFlowchartHeader name={name || "Unknown"} create={create} />
        <div className="grow h-full flex items-center justify-center">
          <Block />
        </div>
      </div>
      <Sidebar />
    </div>
  );
};
