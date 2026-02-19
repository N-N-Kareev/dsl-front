"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { MemoGrid } from "@/src/components/Dashboards/Dashboard/components/Grid/MemoGrid";
import { SyncLoader } from "react-spinners";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { appActions } from "@/src/store/slices/app.slice";
import { FullScreenIcon } from "@/assets/icons";
import { useParams, useRouter, useSearchParams } from "next/navigation";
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
import { fetchApiKey } from "@/src/requests/getApiKey";
import { PopupDashboard } from "./components/NewPopupDashboard/PopupDashboard";
import { getDashboardParameters } from "@/src/requests/Dashboard/getDashboardParameters";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { createWidgetDraftRequest } from "@/src/requests/Mapping/createWidgetDraftRequest";

function generateUniqueName(
  baseName: string,
  existingItems: { name: string }[],
): string {
  const regex = new RegExp(`^${baseName}(?:_(\\d+))?$`);
  let maxIndex = 0;

  for (const item of existingItems) {
    const match = item.name.match(regex);
    if (match) {
      const index = match[1] ? parseInt(match[1], 10) : 0;
      maxIndex = Math.max(maxIndex, index);
    }
  }

  const nextIndex = maxIndex + 1;
  return nextIndex === 1 ? `${baseName}_1` : `${baseName}_${nextIndex}`;
}

function findOptimalPosition(
  widgets: DashboardWidget[],
  containerWidth: number,
  containerHeight: number,
  minWidth: number = 400,
  minHeight: number = 400,
): { x: number; y: number; w: number; h: number } {
  if (widgets.length === 0) {
    return {
      x: 0,
      y: 0,
      w: containerWidth,
      h: containerHeight,
    };
  }

  const hasFreeSpace = (
    x: number,
    y: number,
    w: number,
    h: number,
  ): boolean => {
    if (x + w > containerWidth || y + h > containerHeight) {
      return false;
    }

    for (const widget of widgets) {
      const hasOverlap = !(
        x + w <= widget.x ||
        x >= widget.x + widget.w ||
        y + h <= widget.y ||
        y >= widget.y + widget.h
      );

      if (hasOverlap) {
        return false;
      }
    }

    return true;
  };

  let bestArea = 0;
  let bestPosition: { x: number; y: number; w: number; h: number } | null =
    null;

  const step = 20;

  for (let startY = 0; startY <= containerHeight - minHeight; startY += step) {
    for (let startX = 0; startX <= containerWidth - minWidth; startX += step) {
      if (!hasFreeSpace(startX, startY, minWidth, minHeight)) {
        continue;
      }

      let maxWidth = minWidth;
      for (let w = minWidth + step; w <= containerWidth - startX; w += step) {
        if (hasFreeSpace(startX, startY, w, minHeight)) {
          maxWidth = w;
        } else {
          break;
        }
      }

      let maxHeight = minHeight;
      for (let h = minHeight + step; h <= containerHeight - startY; h += step) {
        if (hasFreeSpace(startX, startY, maxWidth, h)) {
          maxHeight = h;
        } else {
          break;
        }
      }

      const area = maxWidth * maxHeight;
      if (area > bestArea) {
        bestArea = area;
        bestPosition = {
          x: startX,
          y: startY,
          w: maxWidth,
          h: maxHeight,
        };
      }
    }
  }

  if (bestPosition && bestArea >= minWidth * minHeight) {
    return bestPosition;
  }

  return {
    x: 0,
    y: 0,
    w: minWidth,
    h: minHeight,
  };
}

export const Dashboard = ({
  create,
  setDashboardRect,
  dashboardWidth,
  dashboardHeight,
  setDashboardWidth,
  setDashboardHeight,
}: {
  create?: boolean;
  dashboardWidth: number;
  dashboardHeight: number;
  setDashboardWidth: React.Dispatch<React.SetStateAction<number>>;
  setDashboardHeight: React.Dispatch<React.SetStateAction<number>>;
  setDashboardRect: React.Dispatch<React.SetStateAction<DOMRect | null>>;
}) => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const router = useRouter();

  const { toolbar, isSidebarFullOpened } = useAppSelector(
    (state) => state.common,
  );
  const { tempDashboard, viewDashboardId, popup, widgets } = useAppSelector(
    (state) => state.dashboard,
  );

  const gridWrapperRef = useRef<HTMLDivElement>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<number | null>(null);

  const widgetAddedRef = useRef<boolean>(false);
  const addedWidgetIdRef = useRef<string | null>(null);
  const widgetsRef = useRef<DashboardWidget[]>([]);

  const [gridWidth, setGridWidth] = useState<number>(0);
  const [gridHeight, setGridHeight] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [activeEl, setActiveEl] = useState<any | null>(null);
  const [targetDashboardId, setTargetDashboardId] = useState<string>("");
  const [targetDashboardParameters, setTargetDashboardParameters] = useState<
    URLSearchParams[]
  >([]);
  const params = useParams<{ id: string }>();
  const dashboardId = params?.id as string;
  const viewMode = searchParams.get("viewMode") === "true";
  const departmentId = searchParams.get("departmentId");

  const shouldAddWidget = searchParams.get("addWidget") === "true";
  const widgetTemplateDraftId = searchParams.get("widgetTemplateDraftId");
  const widgetName = searchParams.get("widgetName");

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
  const [apiKey, setApiKey] = useState<string | null>(null);

  const transitionParameters = Object.fromEntries(
    Array.from(searchParams.entries()).filter(
      ([key]) =>
        key !== "viewMode" &&
        key !== "departmentId" &&
        key !== "addWidget" &&
        key !== "widgetTemplateDraftId" &&
        key !== "widgetName",
    ),
  );
  const { data: dashboard } = dashboardsAPI.useGetDashboardByIdQuery({
    id: viewDashboardId! || dashboardId!,
    params: transitionParameters,
  });
  const [addWidgetActions] = widgetsAPI.useAddWidgetActionsMutation();

  useEffect(() => {
    widgetsRef.current = widgets;
  }, [widgets]);

  const onToggleFullscreenMode = useCallback(() => {
    if (viewDashboardId) {
      dispatch(dashboardActions.setViewDashboardId(null));
    }

    const nextUrl = `${window.location.pathname}?viewMode=${!viewMode}&departmentId=${departmentId}`;
    const currentUrl = `${window.location.pathname}${window.location.search}`;

    if (currentUrl !== nextUrl) {
      router.replace(nextUrl, { scroll: true });
    }
  }, [dispatch, viewMode, viewDashboardId, departmentId, router]);

  const onExtendedToolbar = useCallback(() => {
    dispatch(appActions.setToolbarExtended(false));
  }, [dispatch]);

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

  // const switchDashboard = useCallback(
  //   async (data: {
  //     type: "OPEN_DASHBOARD";
  //     target: "DASHBOARD";
  //     data: {
  //       dashboardId: string;
  //       mappingValues: {
  //         columnName: string;
  //         dashboardParameterId: string;
  //         mappingValueString: string;
  //       }[];
  //     };
  //     sourceWidgetId: string;
  //   }) => {
  //     if (data.data.mappingValues && data.data.dashboardId) {
  //       const anotherDashboardParameters = await getDashboardParameters(
  //         data.data.dashboardId,
  //       );
  //       const transformParameters = data.data.mappingValues.map(
  //         (mappingValue) => {
  //           const foundParameter = anotherDashboardParameters.content.find(
  //             (parameter: { id: string; name: string }) =>
  //               parameter.id === mappingValue.dashboardParameterId,
  //           );
  //           return new URLSearchParams({
  //             [foundParameter.name]: JSON.stringify({
  //               columnName: mappingValue.columnName,
  //               mappingValueString: mappingValue.mappingValueString,
  //             }),
  //           });
  //         },
  //       );
  //       if (transformParameters) {
  //         const fullUrl = `/dashboard_view/${data.data.dashboardId}?departmentId=${departmentId}&${transformParameters}`;
  //         dispatch(dashboardActions.clearWidgets());
  //         router.push(sanitizePath(fullUrl));
  //       }
  //     }
  //   },
  //   [departmentId, dispatch, router],
  // );

  const switchDashboard = async (data: {
    type: "OPEN_DASHBOARD";
    target: "DASHBOARD";
    data: {
      dashboardId: string;
      mappingValues: {
        columnName: string;
        dashboardParameterId: string;
        mappingValueString: string;
      }[];
    };
    sourceWidgetId: string;
  }) => {
    if (data.data.mappingValues) {
      if (data.data.dashboardId) {
        const anotherDashboardParameters = await getDashboardParameters(
          data.data.dashboardId,
        );
        const transformParameters = data.data.mappingValues.map(
          (mappingValue) => {
            const foundParameter = anotherDashboardParameters.content.find(
              (parameter: { id: string; name: string }) =>
                parameter.id === mappingValue.dashboardParameterId,
            );
            return new URLSearchParams({
              [foundParameter.name]: JSON.stringify({
                columnName: mappingValue.columnName,
                mappingValueString: mappingValue.mappingValueString,
              }),
            });
          },
        );
        if (transformParameters) {
          const fullUrl = `/dashboard_view/${data.data.dashboardId}?departmentId=${departmentId}&${transformParameters}`;
          dispatch(dashboardActions.clearWidgets());
          router.push(sanitizePath(fullUrl));
        }
      }
    }
  };

  // const showPopupDashboard = useCallback(
  //   async (data: {
  //     type: "POPUP_DASHBOARD";
  //     target: "DASHBOARD";
  //     data: {
  //       dashboardId: string;
  //       mappingValues: {
  //         columnName: string;
  //         dashboardParameterId: string;
  //         mappingValueString: string;
  //       }[];
  //     };
  //     sourceWidgetId: string;
  //   }) => {
  //     if (data.data.mappingValues && data.data.dashboardId) {
  //       const anotherDashboardParameters = await getDashboardParameters(
  //         data.data.dashboardId,
  //       );
  //       const transformParameters = data.data.mappingValues.map(
  //         (mappingValue) => {
  //           const foundParameter = anotherDashboardParameters.content.find(
  //             (parameter: { id: string; name: string }) =>
  //               parameter.id === mappingValue.dashboardParameterId,
  //           );
  //           return new URLSearchParams({
  //             [foundParameter.name]: JSON.stringify({
  //               columnName: mappingValue.columnName,
  //               mappingValueString: mappingValue.mappingValueString,
  //             }),
  //           });
  //         },
  //       );
  //       if (transformParameters) {
  //         setTargetDashboardId(data.data.dashboardId);
  //         setTargetDashboardParameters(transformParameters);
  //       }
  //     }
  //   },
  //   [],
  // );

  const showPopupDashboard = async (data: {
    type: "POPUP_DASHBOARD";
    target: "DASHBOARD";
    data: {
      dashboardId: string;
      mappingValues: {
        columnName: string;
        dashboardParameterId: string;
        mappingValueString: string;
      }[];
    };
    sourceWidgetId: string;
  }) => {
    if (data.data.mappingValues) {
      if (data.data.dashboardId) {
        const anotherDashboardParameters = await getDashboardParameters(
          data.data.dashboardId,
        );
        const transformParameters = data.data.mappingValues.map(
          (mappingValue) => {
            const foundParameter = anotherDashboardParameters.content.find(
              (parameter: { id: string; name: string }) =>
                parameter.id === mappingValue.dashboardParameterId,
            );
            return new URLSearchParams({
              [foundParameter.name]: JSON.stringify({
                columnName: mappingValue.columnName,
                mappingValueString: mappingValue.mappingValueString,
              }),
            });
          },
        );
        if (transformParameters) {
          setTargetDashboardId(data.data.dashboardId);
          setTargetDashboardParameters(transformParameters);
        }
      }
    }
  };

  useEffect(() => {
    let isCancelled = false;

    const addWidgetToDashboard = async () => {
      if (isCancelled) return;

      if (widgetAddedRef.current) {
        return;
      }

      if (
        shouldAddWidget &&
        widgetTemplateDraftId &&
        widgetName &&
        tempDashboard?.draftId &&
        dashboard?.sessionId
      ) {
        try {
          widgetAddedRef.current = true;

          const currentWidgets = widgetsRef.current;

          const existingWidget = currentWidgets.find(
            (w) => w.widgetTemplateId === widgetTemplateDraftId,
          );

          if (
            existingWidget &&
            addedWidgetIdRef.current === widgetTemplateDraftId
          ) {
            const newParams = new URLSearchParams(searchParams.toString());
            newParams.delete("addWidget");
            newParams.delete("widgetTemplateDraftId");
            newParams.delete("widgetName");

            if (!isCancelled) {
              router.replace(
                `${window.location.pathname}?${newParams.toString()}`,
                { scroll: false },
              );
            }
            return;
          }

          addedWidgetIdRef.current = widgetTemplateDraftId;

          const containerWidth = dashboardWidth || dashboard.modalWidth || 1920;
          const containerHeight =
            dashboardHeight || dashboard.modalHeight || 1080;
          const minWidgetWidth = 400;
          const minWidgetHeight = 400;

          const optimalPosition = findOptimalPosition(
            currentWidgets,
            containerWidth,
            containerHeight,
            minWidgetWidth,
            minWidgetHeight,
          );

          const content = await createWidgetDraftRequest(
            tempDashboard.draftId,
            widgetTemplateDraftId,
            decodeURIComponent(widgetName),
            optimalPosition.x,
            optimalPosition.y,
            optimalPosition.w,
            optimalPosition.h,
            "",
            "",
          );

          if (isCancelled) return;

          const widget: DashboardWidget = {
            id: crypto.randomUUID(),
            type: "INFO_BLOCK",
            preferredWidth: content.preferredWidth || optimalPosition.w,
            preferredHeight: content.preferredHeight || optimalPosition.h,
            name: generateUniqueName(
              decodeURIComponent(widgetName),
              currentWidgets,
            ),
            widgetTemplateId: widgetTemplateDraftId,
            sourceId: content.draftId,
            htmlRootUrl: content.htmlRootUrl,
            x: optimalPosition.x,
            y: optimalPosition.y,
            w: optimalPosition.w,
            h: optimalPosition.h,
          };

          dispatch(dashboardActions.addWidget(widget));

          dispatch(
            openSnackBarAction(
              SnackType.success,
              `Widget "${decodeURIComponent(widgetName)}" added to dashboard!`,
              true,
            ),
          );

          const newParams = new URLSearchParams(searchParams.toString());
          newParams.delete("addWidget");
          newParams.delete("widgetTemplateDraftId");
          newParams.delete("widgetName");

          router.replace(
            `${window.location.pathname}?${newParams.toString()}`,
            { scroll: false },
          );
        } catch (error) {
          if (isCancelled) return;

          widgetAddedRef.current = false;
          addedWidgetIdRef.current = null;

          dispatch(
            openSnackBarAction(
              SnackType.error,
              "Failed to add widget to dashboard",
              true,
            ),
          );
        }
      }
    };

    addWidgetToDashboard();

    return () => {
      isCancelled = true;
    };
  }, [
    shouldAddWidget,
    widgetTemplateDraftId,
    widgetName,
    tempDashboard?.draftId,
    dashboard?.sessionId,
    dashboard?.modalWidth,
    dashboard?.modalHeight,
    dashboardWidth,
    dashboardHeight,
    dispatch,
    router,
    searchParams,
  ]);

  useEffect(() => {
    widgetAddedRef.current = false;
    addedWidgetIdRef.current = null;
  }, [dashboardId]);

  useEffect(() => {
    let isCancelled = false;

    const fetchApiKeyAsync = async () => {
      try {
        const fetchedApiKey = await fetchApiKey();
        if (!isCancelled) {
          setApiKey(fetchedApiKey);
        }
      } catch (e) {
        if (!isCancelled) {
          console.error("Failed to fetch apiKey", e);
        }
      }
    };

    fetchApiKeyAsync();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setIsLoaded(true), 10);
    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  const updateGridSize = useCallback(() => {
    if (gridWrapperRef.current) {
      const w = gridWrapperRef.current.clientWidth;
      const h = gridWrapperRef.current.clientHeight;
      setGridWidth(w);
      setGridHeight(h);
    }
  }, []);

  useEffect(() => {
    updateGridSize();
  }, [updateGridSize, viewMode, isSidebarFullOpened]);

  useEffect(() => {
    const timeoutId = window.setTimeout(updateGridSize, 180);
    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [toolbar.settings, toolbar.order, toolbar.extended, updateGridSize]);

  const fetchWidgets = useCallback(
    async (dashboardId: string, sessionId: string) => {
      const { content } = await getWidgets({ dashboardId, sessionId }).unwrap();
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

      dispatch(dashboardActions.addWidgets(widgets));
    },
    [dispatch, getWidgets],
  );

  useEffect(() => {
    if (viewMode && dashboard) {
      fetchWidgets(viewDashboardId || dashboard.id, dashboard.sessionId);
    }
  }, [viewMode, viewDashboardId, dashboard, fetchWidgets]);

  useEffect(() => {
    if (dashboardId && dashboard && !viewDashboardId) {
      if (!tempDashboard || tempDashboard.sourceId !== dashboardId) {
        createDraftFromDashboard({ sourceId: dashboardId })
          .unwrap()
          .then((res) => {
            dispatch(dashboardActions.setTempDashboard(res));
            dispatch(dashboardActions.setDashboard(dashboard));

            getWidgetDraft({
              dashboardId: res.draftId,
              // @ts-ignore
              sessionId: dashboard.sessionId,
            } as any)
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

                dispatch(dashboardActions.addWidgets(widgets));
              });
          });
      }
    }
  }, [
    dashboardId,
    dashboard,
    tempDashboard,
    viewDashboardId,
    createDraftFromDashboard,
    dispatch,
    getWidgetDraft,
  ]);

  useEffect(() => {
    let isUnmounted = false;

    const clearReconnectTimeout = () => {
      if (reconnectTimeoutRef.current !== null) {
        window.clearTimeout(reconnectTimeoutRef.current);
        reconnectTimeoutRef.current = null;
      }
    };

    const connectWebSocket = () => {
      if (isUnmounted) return;

      if (wsRef.current) {
        wsRef.current.close();
      }

      if (dashboard?.sessionId && apiKey) {
        const url = `${process.env.NEXT_PUBLIC_SOCKET_URL}/ws/dashboard_sessions/${dashboard.sessionId}/dashboard`;
        const ws = new WebSocket(url);
        wsRef.current = ws;

        ws.onopen = () => {
          ws.send(
            JSON.stringify({
              type: "AUTH",
              apiKey: apiKey,
            }),
          );
        };

        ws.onmessage = (message) => {
          const messageData = JSON.parse(message.data);

          switch (messageData.type) {
            case "OPEN_DASHBOARD":
              switchDashboard(messageData);
              break;

            case "POPUP_DASHBOARD":
              showPopupDashboard(messageData);
              break;

            default:
              console.log("Unknown WS message type:", messageData.type);
          }
        };

        ws.onerror = (err) => {
          console.error("WebSocket error:", err);
          ws.close();
        };

        ws.onclose = () => {
          if (isUnmounted) return;
          console.log("Socket closed. Reconnecting in 3 sec");
          clearReconnectTimeout();
          reconnectTimeoutRef.current = window.setTimeout(
            connectWebSocket,
            3000,
          );
        };
      }
    };

    connectWebSocket();

    return () => {
      isUnmounted = true;
      clearReconnectTimeout();
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [dashboard?.sessionId, apiKey, switchDashboard, showPopupDashboard]);

  useEffect(() => {
    if (dashboard) {
      setDashboardWidth(dashboard.modalWidth);
      setDashboardHeight(dashboard.modalHeight);
    }
  }, [
    dashboard?.modalWidth,
    dashboard?.modalHeight,
    setDashboardWidth,
    setDashboardHeight,
  ]);

  return (
    <div className="relative h-full bg-opacity-50">
      <div
        className="absolute left-0 top-0 w-full h-full bg-black overflow-hidden"
        ref={gridWrapperRef}
        onClick={onExtendedToolbar}
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          width: !!dashboardWidth && !viewMode ? `${dashboardWidth}px` : "100%",
          height:
            !!dashboardHeight && !viewMode ? `${dashboardHeight}px` : "100%",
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
      <PopupDashboard
        dashboardId={targetDashboardId}
        targetDashboardParameters={targetDashboardParameters}
        isOpen={!!targetDashboardId}
        onClose={() => {
          setTargetDashboardId("");
        }}
      />
    </div>
  );
};
