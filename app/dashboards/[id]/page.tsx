'use client';

import React from 'react';
import { DashboardView } from '@/app/dashboards/[id]/dashboard.view';
import classNames from "classnames";

export default function Page() {
  return (
    <div className="w-full flex h-screen bg-custom-linear-gradient overflow-hidden">
      <div className={classNames({ 'pb-8': false }, 'flex flex-col flex-grow w-full')}>
        <div className="flex-grow">
          <DashboardView />
        </div>
      </div>
    </div>
  );
}
