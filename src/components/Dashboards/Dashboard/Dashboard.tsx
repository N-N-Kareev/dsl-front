import React, { useEffect, useRef, useState, useCallback } from "react";
import { MemoGrid } from "@/src/components/Dashboards/Dashboard/components/Grid/MemoGrid";
import { SyncLoader } from "react-spinners";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import { FullScreenIcon } from "@/assets/icons";
import { useParams } from "next/navigation";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import { useBoolean } from "usehooks-ts";
import StorageModal from "@/src/components/AllModals/StorageModal/StorageModal";
import DashboardPopup from "@/src/components/Dashboards/Dashboard/components/DashboardPopup/DashboardPopup";
import { Storage } from "@/src/store/counter/storagesSlice";
import { IStorageTemp } from "@/src/models/IStorage";
import DashboardModal from "@/src/components/AllModals/DashboardModal/DashboardModal";
import { Dashboard as DashboardType } from "@/src/store/counter/dashboardsSlice";
import { Component } from "@/src/store/counter/componentSlice";
import { widgetsAPI } from "@/src/store/api/widgetsAPI";
import WidgetsModal from "../../AllModals/WidgetsModal/WidgetsModal";
import { openSnackBarAction } from "@/src/store/actions/openSnackBar";
import { SnackType } from "@/src/store/counter/snackBarSlice";

export const Dashboard = ({
  create,
  setDashboardRect,
}: {
  create?: boolean;
  setDashboardRect: React.Dispatch<React.SetStateAction<DOMRect | null>>;
}) => {
  const dispatch = useAppDispatch();
  const { isFullscreenMode, toolbar, isSidebarFullOpened } = useAppSelector(
    (state) => state.common,
  );
  const { tempDashboard, viewDashboardId, popup } = useAppSelector(
    (state) => state.dashboard,
  );

  const gridWrapperRef = useRef<HTMLDivElement>(null);
  const [gridWidth, setGridWidth] = useState<number>(0);
  const [gridHeight, setGridHeight] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [activeEl, setActiveEl] = useState<any | null>(null);
  const params = useParams<{ id: string }>();
  const dashboardId = params?.id as string;
  const { value: isOpenStorage, toggle: toggleStorage } = useBoolean(false);
  const { value: isOpenDashboard, toggle: toggleDashboard } = useBoolean(false);
  const { value: isOpenWidget, toggle: toggleWidget } = useBoolean(false);
  const [seeSwitchDashboard, setSwitchDashboard] = useState<
    Component | undefined
  >();
  const [seeShowPopup, setShowPopup] = useState<Component | undefined>();
  const [getWidgetDraft] = dashboardsAPI.useGetWidgetDraftMutation();
  const [getWidgets] = dashboardsAPI.useGetWidgetsMutation();
  const [createDraftFromDashboard] =
    dashboardsAPI.useCreateDraftFromDashboardMutation();
  const { data: dashboard } = dashboardsAPI.useGetDashboardByIdQuery(
    viewDashboardId || dashboardId,
  );
  const [addWidgetActions] = widgetsAPI.useAddWidgetActionsMutation();

  const onToggleFullscreenMode = useCallback(() => {
    if (viewDashboardId) {
      dispatch(dashboardActions.setViewDashboardId(null));
      setTimeout(() => {
        dispatch(appActions.setFullscreenMode(!isFullscreenMode));
      }, 400);
    } else {
      dispatch(appActions.setFullscreenMode(!isFullscreenMode));
    }
  }, [dispatch, isFullscreenMode, viewDashboardId]);

  const onExtendedToolbar = useCallback(() => {
    if (toolbar.extended) dispatch(appActions.setToolbarExtended(false));
  }, [dispatch, toolbar.extended]);

  const onStorage = useCallback(() => toggleStorage(), [toggleStorage]);

  const onStorageClose = useCallback(
    (storage: Storage) => {
      toggleStorage();
      dispatch(
        dashboardActions.setCurrentStorage(storage as unknown as IStorageTemp),
      );
      dispatch(dashboardActions.setView("EDIT_WIDGET_DATA"));
    },
    [dispatch, toggleStorage],
  );

  const onSelectDashboard = useCallback(
    (dashboard: DashboardType) => {
      toggleDashboard();
      if (dashboard.id !== dashboardId && seeSwitchDashboard && activeEl) {
        addWidgetActions({
          targetId: dashboard.id,
          action: "OPEN_DASHBOARD",
          widgetId: activeEl.id,
          componentId: seeSwitchDashboard.id,
        });
        dispatch(
          openSnackBarAction(
            SnackType.success,
            "Dashboard added to popup",
            true,
          ),
        );
      }
    },
    [
      addWidgetActions,
      activeEl,
      dashboardId,
      dispatch,
      seeSwitchDashboard,
      toggleDashboard,
    ],
  );

  const onSelectWidget = useCallback(
    (widget: DashboardWidget) => {
      toggleWidget();
      if (seeShowPopup && activeEl && widget.id) {
        addWidgetActions({
          targetId: widget.id,
          action: "POPUP_WIDGET",
          widgetId: activeEl.id,
          componentId: seeShowPopup.id,
        });
        dispatch(
          openSnackBarAction(SnackType.success, "Widget added to popup", true),
        );
      }
    },
    [addWidgetActions, activeEl, dispatch, seeShowPopup, toggleWidget],
  );

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 10);
  }, []);

  const updateGridSize = useCallback(() => {
    if (gridWrapperRef.current) {
      setGridWidth(gridWrapperRef.current.clientWidth);
      setGridHeight(gridWrapperRef.current.clientHeight);
    }
  }, []);

  useEffect(() => {
    updateGridSize();
  }, [updateGridSize, isFullscreenMode, isSidebarFullOpened]);

  useEffect(() => {
    setTimeout(updateGridSize, 180);
  }, [toolbar.settings, toolbar.order, toolbar.extended, updateGridSize]);

  const fetchWidgets = useCallback(
    async (dashboardId: string, sessionId: string) => {
      const { content } = await getWidgets({ dashboardId, sessionId }).unwrap();

      console.log("dashboardId, sessionId", dashboardId, sessionId);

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
        type: "INFO_BLOCK",
        preferredWidth: 200,
        preferredHeight: 200,
      }));

      console.log("fetch widgets:::", content);

      dispatch(dashboardActions.addWidgets(widgets));
    },
    [dispatch, getWidgets],
  );

  useEffect(() => {
    if (isFullscreenMode && dashboard) {
      fetchWidgets(viewDashboardId || dashboard.id, dashboard.sessionId);
    }
  }, [isFullscreenMode, viewDashboardId, dashboard, fetchWidgets]);

  useEffect(() => {
    if (dashboardId && dashboard && !viewDashboardId) {
      if (!tempDashboard || tempDashboard.sourceId !== dashboardId) {
        createDraftFromDashboard({ sourceId: dashboardId })
          .unwrap()
          .then((res) => {
            dispatch(dashboardActions.setTempDashboard(res));
            dispatch(dashboardActions.setDashboard(dashboard));
            console.log(
              "res.draftId, dashboard.sessionId",
              res.draftId,
              dashboard.sessionId,
            );

            getWidgetDraft({
              dashboardId: res.draftId,
              // @ts-ignore
              sessionId: dashboard.sessionId,
            })
              .unwrap()
              .then(({ content }) => {
                const widgets: DashboardWidget[] = content.map((widget) => ({
                  id: widget.sourceId,
                  x: widget.x,
                  y: widget.y,
                  w: widget.width,
                  h: widget.height,
                  name: widget.name,
                  sourceId: widget.draftId,
                  htmlRootUrl: widget.htmlRootUrl,
                  widgetTemplateId: widget.widgetTemplateId,
                  type: "INFO_BLOCK",
                  preferredWidth: 200,
                  preferredHeight: 200,
                }));

                console.log("useEffect get widgets:::", content);

                dispatch(dashboardActions.addWidgets(widgets));
              });
          });
      }
    }
  }, [dashboardId, dashboard, tempDashboard, viewDashboardId]);
  return (
    <div className="relative h-full bg-black bg-opacity-50">
      <div
        className="absolute left-0 top-0 w-full h-full"
        ref={gridWrapperRef}
        onClick={onExtendedToolbar}
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          width:
            tempDashboard?.modalWidth && !isFullscreenMode
              ? `${tempDashboard?.modalWidth}px`
              : "100%",
          height:
            tempDashboard?.modalHeight && !isFullscreenMode
              ? `${tempDashboard?.modalHeight}px`
              : "100%",
          borderRadius: "16px",
        }}
      >
        {isLoaded ? (
          <MemoGrid
            activeEl={activeEl}
            setActiveEl={setActiveEl}
            setSwitchDashboard={setSwitchDashboard}
            seeSwitchDashboard={seeSwitchDashboard}
            seeShowPopup={seeShowPopup}
            setShowPopup={setShowPopup}
            onDashboard={toggleDashboard}
            onWidget={toggleWidget}
            create={create}
            onStorage={onStorage}
            width={gridWidth}
            height={gridHeight}
            setDashboardRect={setDashboardRect}
          />
        ) : (
          <SyncLoader />
        )}
      </div>
      <div className="fixed left-50 bottom-8 z-30">
        <button
          className="p-2.5 bg-dsl-gray-100 rounded-md text-dsl-gray-600"
          onClick={onToggleFullscreenMode}
        >
          <FullScreenIcon width={20} height={20} />
        </button>
      </div>
      <StorageModal
        onStorageClose={onStorageClose}
        openModal={isOpenStorage}
        handleCloseModal={toggleStorage}
      />
      {popup && <DashboardPopup />}
      {isOpenDashboard && (
        <DashboardModal
          openModal={true}
          onSelect={onSelectDashboard}
          handleCloseModal={toggleDashboard}
        />
      )}
      {isOpenWidget && (
        <WidgetsModal
          openModal={true}
          onSelect={onSelectWidget}
          handleCloseModal={toggleWidget}
        />
      )}
    </div>
  );
};
