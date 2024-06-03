import React, {memo, useEffect} from 'react';
import classNames from "classnames";
import {useAppSelector} from "@/src/hooks/typedAsyncThunk";
import {widgetsAPI} from "@/src/store/api/widgetsAPI";
import {getQueryParams} from "@/src/helpers/getQueryParams";
import {connectWebSocket} from "@/src/helpers/connectWebSocket";
import {useDashboardAnimationContext} from "@/src/components/Dashboards/Dashboard/DashboardAnimationContext";
import {dashboardActions} from "@/src/store/slices/dashboard.slice";
import {useDispatch} from "react-redux";
import { PopupProps } from '@/src/models/IDashboard';

interface WidgetTemplateGridProps {
  widget: any
  cellSize: number
}


const WidgetTemplateGrid = ({widget, cellSize}: WidgetTemplateGridProps) => {

  const { isFullscreenMode } = useAppSelector((state) => state.common);
  const {controls} = useDashboardAnimationContext()
  const dispatch = useDispatch()
  const {
    dashboard
  } = useAppSelector((state) => state.dashboard);

  const {data: templateHTMl} = widgetsAPI.useGetWidgetTemplateHTMLQuery({
    widgetTemplateId: widget.widgetTemplateId ?? "",
    sessionId: dashboard?.sessionId ?? ''
  })

  const switchDashboard = (newDashboardId: string)=>  {
    dispatch(dashboardActions.setViewDashboardId(newDashboardId))
    controls.start({ left: -1000, opacity: 0 }).then(() => {
      controls.start({ left: 1000 }).then(() => {
        controls.start({ left: '50%', opacity: 1 })
      })
    });
  }

  const showWidgetInPopup = (popup: PopupProps)=>  {
    dispatch(dashboardActions.setPopup(popup));
  }


  useEffect(() => {
    if (widget?.htmlRootUrl && isFullscreenMode) {

      const {
        apiKey, sessionId
      } = getQueryParams(widget?.htmlRootUrl);

      connectWebSocket(sessionId, apiKey, switchDashboard, showWidgetInPopup);

    }
  }, [widget?.htmlRootUrl, isFullscreenMode])

  if (!templateHTMl) {
    return <div>loading...</div>
  }


  return (
    <iframe
      key={widget.id}
      className={classNames({ 'z-30': isFullscreenMode }, 'absolute')}
      src={widget?.htmlRootUrl ?? templateHTMl.htmlRootUrl}
      style={{
        left: widget.x * cellSize,
        top: widget.y * cellSize,
        width: widget.w * cellSize,
        height: widget.h * cellSize,
      }}
    />
  )
};

export default memo(WidgetTemplateGrid);
