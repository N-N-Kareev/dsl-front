'use client';

import React, { useEffect, useState } from 'react';
import { Header } from '@/src/components/Dashboards/Header/Header';
import { Dashboard } from '@/src/components/Dashboards/Dashboard/Dashboard';
import { EditWidgetData } from '@/src/components/Dashboards/EditWidgetData/ViewWidgetData';
import { Sidebar } from '@/src/components/Dashboards/Sidebar/Sidebar';
import { useAppSelector } from '@/src/hooks/typedAsyncThunk';
import { dashboardActions } from '@/src/store/slices/dashboard.slice';
import { useDispatch } from 'react-redux';
import { Settings } from '@/src/components/Dashboards/Sidebar/components/Settings/Settings';

export const DashboardView = ({ create }: { create?: boolean }) => {
  const { isFullscreenMode, toolbar } = useAppSelector((state) => state.common);
  const { view } = useAppSelector((state) => state.dashboard);
  const dispatch = useDispatch();
  const [dashboardRect, setDashboardRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    if (create) {
      dispatch(dashboardActions.clearWidgets());
    }
  }, [create]);

  return (
    <div className='flex h-full gap-2'>
      <div className='flex flex-col w-full shrink'>
        {isFullscreenMode ? null : (
          <Header
            create={create || false}
            dashboardRect={dashboardRect}
          />
        )}

        <div className='grow h-full'>
          {view === 'DASHBOARD' ? (
            <Dashboard
              create={create}
              setDashboardRect={setDashboardRect}
            />
          ) : (
            view === 'EDIT_WIDGET_DATA' && <EditWidgetData />
          )}
        </div>
      </div>
      {!isFullscreenMode && (toolbar.isOpen ? <Sidebar /> : <Settings />)}
    </div>
  );
  // разметка : сайдбар под хедером
  // return (
  //   <div className='flex flex-col h-full w-full'>
  //     {!isFullscreenMode && <Header create={create || false} />}

  //     <div className='flex grow h-full w-full gap-2'>
  //       <div className='flex-grow h-full'>
  //         {view === 'DASHBOARD' ? (
  //           <Dashboard create={create} />
  //         ) : (
  //           view === 'EDIT_WIDGET_DATA' && <EditWidgetData />
  //         )}
  //       </div>
  //       {!isFullscreenMode && (toolbar.isOpen ? <Sidebar /> : <Settings />)}
  //     </div>
  //   </div>
  // );
};
