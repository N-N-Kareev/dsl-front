"use client";
import { StyledBackdrop } from "@/public/style";
import PageTransitionEffect from "@/src/components/Dashboards/Dashboard/components/PageTransitionEffect/PageTransitionEffect";
import { Loading } from "@/src/components/Loading/Loading";
import { useAppDispatch, useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
import { DashboardWidget } from "@/src/store/slices/dashboard.slice";
import { ModaLBox } from "@/src/styles/muiStyledGlobal";
import { Modal } from "@mui/material";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { WidgetFrame } from "./WidgetFrame";

export const PopupDashboard = ({
  dashboardId,
  isOpen,
  onClose,
  targetDashboardParameters,
}: {
  dashboardId: string;
  isOpen: boolean;
  onClose: () => void;
  targetDashboardParameters: URLSearchParams[];
}) => {
  const [getWidgets] = dashboardsAPI.useGetWidgetsMutation();
  const { viewDashboardId } = useAppSelector((state) => state.dashboard);
  const mergedParameters = useMemo(() => {
    const finalParams: Record<string, string> = {};
    targetDashboardParameters.forEach((searchParams) => {
      const currentParams = Object.fromEntries(searchParams.entries());
      Object.assign(finalParams, currentParams);
    });

    return finalParams;
  }, [targetDashboardParameters]);
  const { data: dashboard } = dashboardsAPI.useGetDashboardByIdQuery({
    id: viewDashboardId || dashboardId,
    params: mergedParameters,
  });
  const [widgets, setWidgets] = useState<DashboardWidget[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchWidgets = useCallback(
    async (dashboardId: string, sessionId: string) => {
      setIsLoading(true);
      const { content } = await getWidgets({
        dashboardId,
        sessionId,
      }).unwrap();

      const transformWidgets: DashboardWidget[] = content.map((widget) => ({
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

      setWidgets(transformWidgets);
      setIsLoading(false);
    },
    [getWidgets],
  );

  useEffect(() => {
    if (dashboard) {
      fetchWidgets(viewDashboardId || dashboard.id, dashboard.sessionId);
    }
  }, [viewDashboardId, dashboard, fetchWidgets]);

  const width = Math.max(dashboard?.modalWidth || 0, 600);
  const height = Math.max(dashboard?.modalHeight || 0, 600);

  return (
    <Modal open={isOpen} onClose={onClose} BackdropComponent={StyledBackdrop}>
      <ModaLBox
        sx={{
          width,
          height,
        }}
      >
        <PageTransitionEffect dashboard={undefined}>
          {!isLoading ? (
            <div className="relative bg-black bg-opacity-50">
              <div className="absolute left-0 top-0 w-full h-full max-h-[100vh]">
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                  }}
                >
                  {widgets.map((widget) => (
                    <WidgetFrame
                      key={widget.id}
                      widget={widget}
                      dashboardSessionId={dashboard?.sessionId ?? ""}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <Loading />
          )}
        </PageTransitionEffect>
      </ModaLBox>
    </Modal>
  );
};
