import { widgetsAPI } from "@/src/store/api/widgetsAPI";
import { DashboardWidget } from "@/src/store/slices/dashboard.slice";
import { skipToken } from "@reduxjs/toolkit/query";
import { useState } from "react";
import { Rnd } from "react-rnd";

export const WidgetFrame = ({
  widget,
  dashboardSessionId,
}: {
  widget: DashboardWidget;
  dashboardSessionId: string;
}) => {
  const [isLoading, setIsLoading] = useState(true);

  const { data: templateHTML } = widgetsAPI.useGetWidgetTemplateHTMLQuery(
    !widget.htmlRootUrl
      ? {
          widgetTemplateId: widget.widgetTemplateId ?? "",
          sessionId: dashboardSessionId,
        }
      : skipToken,
  );

  const htmlUrl =
    widget.htmlRootUrl ??
    `${templateHTML?.htmlRootUrl}&widgetId=${widget.id}&sessionId=${dashboardSessionId}`;

  return (
    <Rnd
      size={{
        width: widget.w,
        height: widget.h,
      }}
      position={{
        x: widget.x,
        y: widget.y,
      }}
      bounds="parent"
      disableDragging
      enableResizing={false}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          pointerEvents: "all",
          overflow: "hidden",
          background: "transparent",
          borderRadius: 8,
        }}
      >
        <iframe
          src={htmlUrl}
          onLoad={() => setIsLoading(false)}
          width="100%"
          style={{
            opacity: isLoading ? 0 : 1,
            width: "100%",
            height: "100%",
            border: "none",
            borderRadius: 8,
          }}
        />
      </div>
    </Rnd>
  );
};
