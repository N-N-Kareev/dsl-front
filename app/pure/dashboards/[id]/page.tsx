'use client';
import { MemoGrid } from '@/src/components/Dashboards/Dashboard/components/Grid/MemoGrid';
import PageTransitionEffect from '@/src/components/Dashboards/Dashboard/components/PageTransitionEffect/PageTransitionEffect';
import { Loading } from '@/src/components/Loading/Loading';
import { useAppDispatch, useAppSelector } from '@/src/hooks/typedAsyncThunk';
import { dashboardsAPI } from '@/src/store/api/dashboardsAPI';
import { appActions } from '@/src/store/slices/app.slice';
import {
  dashboardActions,
  DashboardWidget
} from '@/src/store/slices/dashboard.slice';
import { useParams } from 'next/navigation';
import React, { useCallback, useEffect, useState } from 'react';
import { useWindowSize } from 'usehooks-ts';

export default function PureDashboardPage() {
  const params = useParams<{ id: string }>();
  const dashboardId = params?.id as string;
  const dispatch = useAppDispatch();
  const [getWidgets] = dashboardsAPI.useGetWidgetsMutation();
  const { viewDashboardId } = useAppSelector((state) => state.dashboard);
  const { data: dashboard } = dashboardsAPI.useGetDashboardByIdQuery({
    id: viewDashboardId || dashboardId
  });

  const { height, width } = useWindowSize();
  const [isLoading, setIsLoading] = useState(true);

  const fetchWidgets = useCallback(
    async (dashboardId: string, sessionId: string) => {
      setIsLoading(true);
      const { content } = await getWidgets({
        dashboardId,
        sessionId
      }).unwrap();

      const widgets: DashboardWidget[] = content.map((widget) => ({
        id: widget.id,
        x: widget.x,
        y: widget.y,
        w: widget.width,
        h: widget.height,
        name: widget.name,
        sourceId: widget.draftId,
        htmlRootUrl: widget.htmlRootUrl,
        widgetTemplateId: widget.widgetTemplateId,
        type: 'INFO_BLOCK',
        preferredWidth: 200,
        preferredHeight: 200
      }));
      dispatch(dashboardActions.addWidgets(widgets));
      dispatch(appActions.setFullscreenMode(true));

      setIsLoading(false);
    },
    [dispatch, getWidgets]
  );

  useEffect(() => {
    if (dashboard) {
      fetchWidgets(viewDashboardId || dashboard.id, dashboard.sessionId);
    }
  }, [viewDashboardId, dashboard, fetchWidgets]);

  useEffect(() => {
    window.parent!.postMessage(
      { dashboardInfo: dashboard },
      {
        targetOrigin: '*'
      }
    );
  }, [dashboard]);

  const voidCallback = useCallback(() => {}, []);

  const onAllWidgetsLoaded = useCallback(() => {
    const isIframe = window.parent !== window;
    if (isIframe) {
      window.top?.postMessage(
        { dashboardWidgetsDownloaded: true },
        { targetOrigin: '*' }
      );
    }
  }, []);

  return (
    <PageTransitionEffect dashboard={undefined}>
      {!isLoading ? (
        <div className='relative h-full bg-black bg-opacity-50'>
          <div className='absolute left-0 top-0 w-full h-full max-h-[100vh]'>
            <MemoGrid
              activeEl={null}
              setActiveEl={voidCallback}
              setSwitchDashboard={voidCallback}
              setShowPopup={voidCallback}
              onDashboard={voidCallback}
              onWidget={voidCallback}
              create={false}
              onStorage={voidCallback}
              width={width}
              seeShowPopup={undefined}
              seeSwitchDashboard={undefined}
              height={height}
              setDashboardRect={voidCallback}
              onAllWidgetsLoaded={onAllWidgetsLoaded}
            />
          </div>
        </div>
      ) : (
        <Loading />
      )}
    </PageTransitionEffect>
  );
}
