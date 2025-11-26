import { baseAPI } from "@/src/store/api/baseAPI";
import { DashboardWidget } from "@/src/store/slices/dashboard.slice";
import { Component } from "@/src/store/counter/componentSlice";
import { IStorage } from "@/src/models/IStorage";

interface GetAllStoragesArgs {
  departmentId: string;
  page?: number;
  size?: number;
}

interface GetOneArgs {
  departmentId: string;
  widgetId: string;
  dashboardId: string;
}

interface GetOneTemplateArgs {
  widgetTemplateId: string;
  sessionId?: string;
}

interface CreateWidgetArgs {
  dashboardId: string;
  widgetTemplateId: string;
  widget: DashboardWidget;
}

interface GetAllStoragesResponseBody {
  content: IStorage[];
  totalElements: number;
}

interface GetAllComponentsResponseBody {
  content: Component[];
  totalElements: number;
}

export interface HTMLWIdgetsTemplate {
  htmlRootUrl: string;
}

export const widgetsAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getWidgetTemplates: builder.query<
      GetAllStoragesResponseBody,
      GetAllStoragesArgs
    >({
      query: ({ departmentId, page = 0, size = 1000 }) => ({
        url: "/widget_templates",
        method: "GET",
        params: { departmentId, page, size },
      }),
      providesTags: ["Widgets"],
    }),
    getWidgetTemplateHTML: builder.query<
      HTMLWIdgetsTemplate,
      GetOneTemplateArgs
    >({
      query: ({ widgetTemplateId, sessionId }) => {
        return {
          url: `/widget_templates/${widgetTemplateId}`,
          params: { sessionId },
          method: "GET",
        };
      },
      providesTags: ["Widgets"],
    }),
    getWidgetTemplatesHTML: builder.query<
      GetAllStoragesResponseBody,
      GetOneArgs
    >({
      query: ({ departmentId, widgetId, dashboardId }) => {
        const apiKey = sessionStorage.getItem("accessToken");

        return {
          url: `/widget_templates/${dashboardId}`,
          method: "GET",
          params: { widgetId, apiKey },
        };
      },
      providesTags: ["Widgets"],
    }),
    getWidgetComponents: builder.mutation<
      GetAllComponentsResponseBody,
      {
        widgetId: string;
        variant: "widget_templates" | "widgets";
      }
    >({
      query: ({ widgetId, variant }) => ({
        url: `/${variant}/${widgetId}/components`,
        method: "GET",
      }),
      invalidatesTags: ["WidgetComponents"],
    }),
    addWidgetActions: builder.mutation<
      GetAllComponentsResponseBody,
      {
        widgetId: string;
        componentId: string;
        targetId: string;
        action: string;
      }
    >({
      query: ({ widgetId, action, targetId, componentId }) => ({
        url: `/widgets/${widgetId}/components/${componentId}`,
        method: "PATCH",
        body: { action, targetId },
      }),
      invalidatesTags: ["Widgets"],
    }),
    saveWidgets: builder.mutation<GetAllStoragesResponseBody, CreateWidgetArgs>(
      {
        query: ({ dashboardId, widgetTemplateId, widget }) => ({
          url: "/widgets",
          method: "POST",
          body: {
            widgetTemplateId,
            dashboardId,
            name: "widget instance 1",
            x: widget.x,
            y: widget.y,
            width: widget.preferredWidth,
            height: widget.preferredHeight,
          },
        }),
        invalidatesTags: ["Widgets"],
      },
    ),
  }),
});
