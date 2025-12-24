"use client";
import PageTransitionEffect from "@/src/components/Dashboards/Dashboard/components/PageTransitionEffect/PageTransitionEffect";
import { useAppSelector } from "@/src/hooks/typedAsyncThunk";
import { dashboardsAPI } from "@/src/store/api/dashboardsAPI";
import { DashboardWidget } from "@/src/store/slices/dashboard.slice";
import { Modal, Backdrop, styled } from "@mui/material";
import { Box } from "@mui/system";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { WidgetFrame } from "./WidgetFrame";

const StyledBackdrop = styled(Backdrop)(() => ({
  backgroundColor: "rgba(30, 30, 30, 0.30)",
}));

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
      Object.assign(finalParams, Object.fromEntries(searchParams.entries()));
    });
    return finalParams;
  }, [targetDashboardParameters]);

  const { data: dashboard } = dashboardsAPI.useGetDashboardByIdQuery({
    id: viewDashboardId || dashboardId,
    params: mergedParameters,
  });

  const [widgets, setWidgets] = useState<DashboardWidget[]>([]);

  const fetchWidgets = useCallback(
    async (dashboardId: string, sessionId: string) => {
      const { content } = await getWidgets({ dashboardId, sessionId }).unwrap();
      setWidgets(
        content.map((widget) => ({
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
        })),
      );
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
    <Modal
      open={isOpen}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: StyledBackdrop }}
    >
      <Box
        sx={{
          width,
          height,
          position: "absolute" as "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "24px",
          outline: "none",
          boxShadow: "none",
          background: "linear-gradient(72deg, #0A0F18 0%, #373B44 100%)",
          borderRadius: "12px",
          overflow: "hidden",
          border: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <PageTransitionEffect dashboard={undefined}>
          <div className="relative w-full h-full bg-black bg-opacity-50">
            <div className="absolute left-0 top-0 w-full h-full max-h-[100vh]">
              <div
                style={{ position: "relative", width: "100%", height: "100%" }}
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
        </PageTransitionEffect>
      </Box>
    </Modal>
  );
};
