'use client';

import React, { useEffect } from 'react';
import { Header } from '@/src/components/Dashboards/Header/Header';
import { Dashboard } from '@/src/components/Dashboards/Dashboard/Dashboard';
import { EditWidgetData } from '@/src/components/Dashboards/EditWidgetData/ViewWidgetData';
import { Sidebar } from '@/src/components/Dashboards/Sidebar/Sidebar';
import { useAppSelector } from '@/src/hooks/typedAsyncThunk';
import { dashboardActions } from '@/src/store/slices/dashboard.slice';
import { useDispatch } from 'react-redux';

export const DashboardView = ({ create }: { create?: boolean }) => {
  const { isFullscreenMode } = useAppSelector((state) => state.common);
  const { view, widgets } = useAppSelector((state) => state.dashboard);
  const dispatch = useDispatch();

  useEffect(() => {
    if (create) {
      dispatch(dashboardActions.clearWidgets());
    }
  }, [create]);

  console.log('view', view);

  return (
    <div className='flex h-full gap-2'>
      <div className='flex flex-col w-full shrink'>
        {isFullscreenMode ? null : <Header create={create || false} />}
        <div className='grow h-full'>
          {view === 'DASHBOARD' ? (
            <Dashboard create={create} />
          ) : view === 'EDIT_WIDGET_DATA' ? (
            <EditWidgetData
              widgetName={widgets[0] ? widgets[0].name : 'Widget name'}
            />
          ) : null}
        </div>
      </div>
      {!isFullscreenMode && <Sidebar />}
    </div>
  );
};
