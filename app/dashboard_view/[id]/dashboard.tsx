'use client';

import React, { useEffect } from 'react';
import { dashboardActions } from '@/src/store/slices/dashboard.slice';
import { useDispatch } from 'react-redux';
import { DashboardView } from '@/src/components/Dashboards/DashboardView/DashboardView';
import { useParams } from 'next/navigation';

export const Dashboard = () => {
  const dispatch = useDispatch();
  const params = useParams<{ id: string }>();
  const dashboardId = params?.id;

  useEffect(() => {
    return () => {
      dispatch(dashboardActions.clearWidgets());
      dispatch(dashboardActions.setTempDashboard(null));
      dispatch(dashboardActions.setDashboard(null));
    };
  }, []);

  return (
    <div className='flex h-full gap-2'>
      <div className='flex flex-col w-full shrink'>
        <div className='grow h-full'>
          <DashboardView />
        </div>
      </div>
    </div>
  );
};
