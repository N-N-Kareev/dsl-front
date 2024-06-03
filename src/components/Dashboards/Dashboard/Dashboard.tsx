import React from 'react';
import {MemoGrid} from '@/src/components/Dashboards/Dashboard/components/Grid/MemoGrid';
import {SyncLoader} from 'react-spinners';
import {useAppDispatch, useAppSelector} from "@/src/hooks/typedAsyncThunk";
import {appActions} from "@/src/store/slices/app.slice";
import {FullScreenIcon} from "@/assets/icons";
import {useParams} from "next/navigation";
import {dashboardsAPI} from "@/src/store/api/dashboardsAPI";
import {dashboardActions, DashboardWidget} from "@/src/store/slices/dashboard.slice";
import {useBoolean} from "usehooks-ts";
import StorageModal from "@/src/components/AllModals/StorageModal/StorageModal";
import DashboardPopup from "@/src/components/Dashboards/Dashboard/components/DashboardPopup/DashboardPopup";
import {Storage} from "@/src/store/counter/storagesSlice";
import {IStorageTemp} from "@/src/models/IStorage";

export const Dashboard = ({create}: { create?: boolean }) => {
  const dispatch = useAppDispatch();
  const {isFullscreenMode, toolbar, isSidebarFullOpened} = useAppSelector((state) => state.common);
  const {tempDashboard, viewDashboardId, popup} = useAppSelector((state) => state.dashboard);
  const gridWrapperRef = React.useRef<HTMLDivElement>(null);
  const [gridWidth, setGridWidth] = React.useState<number>(0);
  const [gridHeight, setGridHeight] = React.useState<number>(0);
  const [isLoaded, setIsLoaded] = React.useState<boolean>(false);
  const params = useParams<{ id: string }>();
  const dashboardId = params?.id as string;
  const [getWidgetDraft] = dashboardsAPI.useGetWidgetDraftMutation()
  const [getWidgets] = dashboardsAPI.useGetWidgetsMutation()
  const [createDraftFromDashboard] = dashboardsAPI.useCreateDraftFromDashboardMutation();
  const {value: isOpenStorage, toggle: toggleStorage} = useBoolean(false)
  const {data: dashboard} = dashboardsAPI.useGetDashboardByIdQuery(viewDashboardId ? viewDashboardId : dashboardId);

  const onToggleFullscreenMode = () => {
    if (viewDashboardId) {
      dispatch(dashboardActions.setViewDashboardId(null));
      setTimeout(() => {
        dispatch(appActions.setFullscreenMode(!isFullscreenMode));
      }, 400)
    } else {
      dispatch(appActions.setFullscreenMode(!isFullscreenMode));
    }
  };

  const onExtendedToolbar = React.useCallback(() => {
    if (toolbar.extended)
      dispatch(appActions.setToolbarExtended(false));
  }, [dispatch, toolbar.extended]);

  const onStorage = () => {
    toggleStorage()
  }

  const onStorageClose = (storage: Storage) => {
    toggleStorage()
    dispatch(dashboardActions.setCurrentStorage(storage as unknown as IStorageTemp))
    dispatch(dashboardActions.setView('EDIT_WIDGET_DATA'))
  }

  React.useEffect(() => {
    setTimeout(() => setIsLoaded(true), 10);
  }, []);

  React.useEffect(() => {
    if (!gridWrapperRef.current) return;

    setGridWidth(gridWrapperRef.current.clientWidth);
    setGridHeight(gridWrapperRef.current.clientHeight);

  }, [
    isFullscreenMode,
    gridWrapperRef.current?.clientHeight,
    gridWrapperRef.current?.clientWidth,
    isSidebarFullOpened,
  ]);

  React.useEffect(() => {
    setTimeout(() => {
      if (!gridWrapperRef.current) return;
      setGridWidth(gridWrapperRef.current.clientWidth);
      setGridHeight(gridWrapperRef.current.clientHeight);
    }, 180);
  }, [toolbar.settings, toolbar.order, toolbar.extended]);

  React.useEffect(() => {
    if (isFullscreenMode) {
      if (!viewDashboardId && dashboard) {
        getWidgets({
          dashboardId: dashboard.id, sessionId: dashboard?.sessionId
        }).unwrap().then(({content}) => {

          const widgets: DashboardWidget[] = content.map(widget => {

            return {
              id: widget.id,
              x: widget.x,
              y: widget.y,
              w: widget.width,
              h: widget.height,
              sourceId: widget.draftId,
              htmlRootUrl: widget.htmlRootUrl,
              widgetTemplateId: widget.widgetTemplateId,
              type: 'INFO_BLOCK',
              preferredWidth: 400,
              preferredHeight: 400,
            }
          })

          dispatch(dashboardActions.addWidgets(widgets))

        })
      } else if (viewDashboardId && dashboard) {
        getWidgets({
          dashboardId: viewDashboardId, sessionId: dashboard?.sessionId
        }).unwrap().then(({content}) => {

          const widgets: DashboardWidget[] = content.map(widget => {

            return {
              id: widget.id,
              x: widget.x,
              y: widget.y,
              w: widget.width,
              h: widget.height,
              sourceId: widget.draftId,
              htmlRootUrl: widget.htmlRootUrl,
              widgetTemplateId: widget.widgetTemplateId,
              type: 'INFO_BLOCK',
              preferredWidth: 400,
              preferredHeight: 400,
            }
          })

          dispatch(dashboardActions.addWidgets(widgets))

        })
      }
    }
  }, [isFullscreenMode, viewDashboardId, dashboard, tempDashboard, dashboardId])

  React.useEffect(() => {
    if (viewDashboardId) {
      if (dashboard && (!tempDashboard || tempDashboard.sourceId !== viewDashboardId)) {
        createDraftFromDashboard({sourceId: viewDashboardId}).unwrap().then(res => {

          dispatch(dashboardActions.setTempDashboard(
            res
          ))
          if (dashboard) {
            dispatch(dashboardActions.setDashboard(
              dashboard
            ))
          }

          getWidgetDraft({
            // @ts-ignore
            dashboardId: viewDashboardId, sessionId: dashboard?.sessionId
          }).unwrap().then(({content}) => {

            const widgets: DashboardWidget[] = content.map(widget => {

              return {
                id: widget.sourceId,
                x: widget.x,
                y: widget.y,
                w: widget.width,
                h: widget.height,
                sourceId: widget.draftId,
                htmlRootUrl: widget.htmlRootUrl,
                widgetTemplateId: widget.widgetTemplateId,
                type: 'INFO_BLOCK',
                preferredWidth: 400,
                preferredHeight: 400,
              }
            })

            dispatch(dashboardActions.addWidgets(widgets))

          })
        })
      }
    } else {
      if (dashboardId && dashboard && (!tempDashboard || tempDashboard.sourceId !== dashboardId)) {
        createDraftFromDashboard({sourceId: dashboardId}).unwrap().then(res => {

          dispatch(dashboardActions.setTempDashboard(
            res
          ))
          if (dashboard) {
            dispatch(dashboardActions.setDashboard(
              dashboard
            ))
          }

          getWidgetDraft({
            // @ts-ignore
            dashboardId: res.draftId, sessionId: dashboard?.sessionId
          }).unwrap().then(({content}) => {

            const widgets: DashboardWidget[] = content.map(widget => {

              return {
                id: widget.sourceId,
                x: widget.x,
                y: widget.y,
                w: widget.width,
                h: widget.height,
                sourceId: widget.draftId,
                htmlRootUrl: widget.htmlRootUrl,
                widgetTemplateId: widget.widgetTemplateId,
                type: 'INFO_BLOCK',
                preferredWidth: 400,
                preferredHeight: 400,
              }
            })

            dispatch(dashboardActions.addWidgets(widgets))

          })
        })
      }
    }
  }, [dashboardId, tempDashboard, dashboard, viewDashboardId])

  return (
    <div className="relative h-full bg-black bg-opacity-50">
      <div className="absolute left-0 top-0 w-full h-full" ref={gridWrapperRef} onClick={onExtendedToolbar}>
        {isLoaded ?
          <MemoGrid create={create} onStorage={onStorage} width={gridWidth as number} height={gridHeight as number}/> :
          <SyncLoader/>}
      </div>
      <div className="absolute left-6 bottom-8 z-30">
        <button className="p-2.5 bg-dsl-gray-100 rounded-md text-dsl-gray-600" onClick={onToggleFullscreenMode}>
          <FullScreenIcon width={20} height={20}/>
        </button>
      </div>
      <StorageModal onStorageClose={onStorageClose} openModal={isOpenStorage} handleCloseModal={toggleStorage}/>
      {
        popup ? <DashboardPopup/> : null
      }
    </div>
  );
};
