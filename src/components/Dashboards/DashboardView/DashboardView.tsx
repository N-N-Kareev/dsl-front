"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { SyncLoader } from "react-spinners";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
import {
  dashboardActions,
  DashboardWidget,
} from "@/src/store/slices/dashboard.slice";
import { fetchApiKey } from "@/src/requests/getApiKey";
import { getDashboardParameters } from "@/src/requests/Dashboard/getDashboardParameters";
import { sanitizePath } from "@/src/helpers/basePrefix";
import { PopupDashboard } from "../Dashboard/components/NewPopupDashboard/PopupDashboard";
import { MemoGridView } from "./MemoGridView";

export const DashboardView = () => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { viewDashboardId } = useAppSelector((state) => state.dashboard);
  const gridWrapperRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [targetDashboardId, setTargetDashboardId] = useState<string>("");
  const [targetDashboardParameters, setTargetDashboardParameters] = useState<
    URLSearchParams[]
  >([]);
  const params = useParams<{ id: string }>();
  const dashboardId = params?.id as string;
  const departmentId = searchParams.get("departmentId");
  const [getWidgets] = dashboardsAPI.useGetWidgetsMutation();
  const [apiKey, setApiKey] = useState<string | null>(null);

  const transitionParameters = Object.fromEntries(
    Array.from(searchParams.entries()).filter(
      ([key, value]) => key !== "viewMode" && key !== "departmentId",
    ),
  );
  const { data: dashboard } = dashboardsAPI.useGetDashboardByIdQuery({
    id: viewDashboardId! || dashboardId!,
    params: transitionParameters,
  });

  useEffect(() => {
    const fetchApiKeyAsync = async () => {
      const fetchedApiKey = await fetchApiKey();
      setApiKey(fetchedApiKey);
    };

    fetchApiKeyAsync();
  }, []);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 10);
  }, []);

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
    if (dashboard) {
      fetchWidgets(viewDashboardId || dashboard.id, dashboard.sessionId);
    }
  }, [viewDashboardId, dashboard, fetchWidgets]);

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
    function connectWebSocket() {
      if (dashboard?.sessionId && apiKey) {
        const url = `${process.env.NEXT_PUBLIC_SOCKET_URL}/ws/dashboard_sessions/${dashboard?.sessionId}/dashboard`;
        const ws = new WebSocket(url);

        ws.onopen = function () {
          ws.send(
            JSON.stringify({
              type: "AUTH",
              apiKey: apiKey,
            }),
          );
        };

        ws.onmessage = function (message) {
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

        ws.onerror = function (err) {
          console.error("WebSocket error:", err);
          ws.close();
        };

        ws.onclose = function () {
          console.log("Socket closed. Reconnecting in 3 sec");
          setTimeout(connectWebSocket, 3000);
        };

        return ws;
      }
    }

    const ws = connectWebSocket();

    return () => {
      ws?.close();
    };
  }, [dashboard?.sessionId, apiKey]);

  return (
    <div className="relative h-full bg-opacity-50">
      <div
        className="absolute left-0 top-0 w-full h-full bg-black"
        ref={gridWrapperRef}
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "16px",
        }}
      >
        {isLoaded ? <MemoGridView /> : <SyncLoader />}
      </div>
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
