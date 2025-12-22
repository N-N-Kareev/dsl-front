'use client';

import React, { useEffect } from 'react';
import classNames from 'classnames';
import { useParams, useSearchParams } from 'next/navigation';
import { dashboardsAPI } from '@/src/store/api/dashboardsAPI';
import PageTransitionEffect from '@/src/components/Dashboards/Dashboard/components/PageTransitionEffect/PageTransitionEffect';
import { Dashboard } from './dashboard';
import { signIn } from 'next-auth/react';

export default function Page() {
  const searchParams = useSearchParams();
  const params = useParams<{ id: string }>();
  const dashboardId = params?.id as string;

  const transitionParameters = Object.fromEntries(
    Array.from(searchParams.entries()).filter(
      ([key]) => key !== 'viewMode' && key !== 'departmentId'
    )
  );

  const { data: dashboard, error } = dashboardsAPI.useGetDashboardByIdQuery({
    id: dashboardId,
    params: transitionParameters
  });

  // Проверка на 401 и триггер авторизации
  useEffect(() => {
    if (error && 'status' in error && error.status === 401) {
      signIn('keycloak');
    }
  }, [error]);

  return (
    <PageTransitionEffect
      start={false}
      dashboard={dashboard}
    >
      <div
        className={classNames(
          { 'pb-8': false },
          'flex flex-col flex-grow w-full'
        )}
      >
        <div className='flex-grow'>
          <Dashboard />
        </div>
      </div>
    </PageTransitionEffect>
  );
}
