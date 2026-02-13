import { IDraftDashboard } from "@/src/models/IDraftDashboard";
import { baseAPI } from "@/src/store/api/baseAPI";
import { IDashboard } from "@/src/models/IDashboard";

interface GetAllArgs {
  departmentId: string;
  page?: number;
  size?: number;
}

export interface WidgetDraft {
  dashboardDraftId: string;
  draftId: string;
  id: string;
  height: number;
  htmlRootUrl: string;
  name: string;
  sourceId: string;
  widgetTemplateId: string;
  width: number;
  x: number;
  y: number;
}

export interface DashboardDraftWidget {
  draftId: string;
  dashboardDraftId: string;
  widgetTemplateId: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  htmlRootUrl: string;
  sourceId?: string;
}

export interface DashboardDraftWidgetRequest {
  content: DashboardDraftWidget[];
}

interface GetAllResponseBody {
  content: IDashboard[];
  totalElements: number;
}

type CreateDraftDto = Pick<IDraftDashboard, "rows" | "columns" | "name"> & {
  departmentId: string;
};

type CreateDraftWidgetDto = Pick<
  IDraftDashboard,
  "rows" | "columns" | "name"
> & { departmentId: string };

type CreateDraftFromDashboardDto = { sourceId: string; departmentId?: string };

interface GetDashboardArgs {
  id: string;
  params?: Record<string, any>;
}

export type UpdateDraftDto = any;

export interface WidgetDraftComponentsResponse {
  content: WidgetDraftComponent[];
}

export interface WidgetDraftComponent {
  id: string;
  componentId: string;
  widgetTemplateId: string;
  name: string;
  description: string;
  selector: string;
  handler: string;
  cssClass: string;
  data: string;
  targetId: string;
  targetTemplateId: string;
  action: "NONE" | "SERVER_EVENT";
  actionScope: "SESSION" | "DASHBOARD";
  initiatorWidgetId: string;
  initiatorComponentId: string;
  htmlElementAttributes: string[];
  parameters: WidgetDraftComponentParameter[];
  generators: WidgetDraftComponentGenerator[];
}

export interface WidgetDraftComponentParameter {
  dashboardParameterId: string;
  columnName: string;
}

export interface WidgetDraftComponentGenerator {
  eventType: "CLICK" | "CHANGE" | "LOAD";
  action: "NONE" | "SERVER_EVENT";
  selector: string;
}

export interface UpdateWidgetDraftComponentDto {
  targetId: string;
  action: "NONE" | "SERVER_EVENT";
  selector: string;
  cssClass: string;
  data: string;
  parameters: {
    dashboardParameterId: string;
    columnName: string;
  }[];
}

export const dashboardsAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    createDraft: builder.mutation<
      Omit<IDraftDashboard, "description">,
      CreateDraftDto
    >({
      query: (body) => ({
        url: "/dashboard_drafts",
        method: "POST",
        body,
      }),
    }),
    createWidgetDraft: builder.mutation<
      Omit<IDraftDashboard, "description">,
      any
    >({
      query: ({ draftId, ...body }) => ({
        url: `/dashboard_drafts/${draftId}/widgets`,
        method: "POST",
        body,
      }),
    }),
    updateWidgetDraft: builder.mutation<
      Omit<IDraftDashboard, "description">,
      any
    >({
      query: ({ sourceId, ...body }) => ({
        url: `/widget_drafts/${sourceId}`,
        method: "PUT",
        body,
      }),
    }),
    deleteWidgetDraft: builder.mutation<
      Omit<IDraftDashboard, "description">,
      string
    >({
      query: (sourceId) => ({
        url: `/widget_drafts/${sourceId}`,
        method: "DELETE",
      }),
    }),
    getWidgetDraft: builder.mutation<
      { content: WidgetDraft[] },
      { dashboardId: string }
    >({
      query: ({ dashboardId }) => ({
        url: `/dashboard_drafts/${dashboardId}/widgets`,
        method: "GET",
      }),
    }),
    getWidgets: builder.mutation<
      { content: WidgetDraft[] },
      { dashboardId: string; sessionId: string }
    >({
      query: ({ dashboardId, sessionId }) => ({
        url: `/widgets`,
        method: "GET",
        params: {
          dashboardId,
          sessionId,
        },
      }),
    }),
    createDraftFromDashboard: builder.mutation<
      IDraftDashboard,
      CreateDraftFromDashboardDto
    >({
      query: (body) => ({
        url: "/dashboard_drafts",
        method: "POST",
        body,
      }),
    }),
    updateDraft: builder.mutation<
      Omit<IDraftDashboard, "sourceId">,
      UpdateDraftDto
    >({
      query: ({ draftId, ...body }) => ({
        url: `/dashboard_drafts/${draftId}`,
        method: "PUT",
        body,
      }),
    }),
    publishDraft: builder.mutation<
      Pick<IDraftDashboard, "sourceId">,
      UpdateDraftDto
    >({
      query: ({ draftId, ...body }) => ({
        url: `/dashboard_drafts/${draftId}`,
        method: "PUT",
        body,
        params: { publish: true },
      }),
      invalidatesTags: ["Dashboards", "Dashboard"],
    }),
    getAllDashboards: builder.query<GetAllResponseBody, GetAllArgs>({
      query: ({ departmentId, page = 0, size = 10 }) => ({
        url: "/dashboards",
        method: "GET",
        params: { departmentId, page, size },
      }),
      providesTags: ["Dashboards"],
    }),
    getDashboardById: builder.query<IDashboard, GetDashboardArgs>({
      query: ({ id, params }) => ({
        url: `/dashboards/${id}`,
        method: "GET",
        params: params,
      }),
      providesTags: ["Dashboard"],
    }),
    deleteDashboardById: builder.mutation<void, string>({
      query: (id) => ({
        url: `/dashboards/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Dashboards"],
    }),
    createDashboard: builder.mutation<void, any>({
      query: (body) => ({
        url: `/dashboards`,
        body,
        method: "POST",
      }),
      invalidatesTags: ["Dashboards"],
    }),
    getWidgetDraftById: builder.query<WidgetDraft, { widgetDraftId: string }>({
      query: ({ widgetDraftId }) => ({
        url: `/widget_drafts/${widgetDraftId}`,
        method: "GET",
      }),
    }),
    getWidgetDraftComponents: builder.query<
      WidgetDraftComponentsResponse,
      { widgetDraftId: string }
    >({
      query: ({ widgetDraftId }) => ({
        url: `/widget_drafts/${widgetDraftId}/components`,
        method: "GET",
      }),
    }),
    updateWidgetDraftComponent: builder.mutation<
      WidgetDraftComponent,
      {
        widgetDraftId: string;
        componentId: string;
        body: UpdateWidgetDraftComponentDto;
      }
    >({
      query: ({ widgetDraftId, componentId, body }) => ({
        url: `/widget_drafts/${widgetDraftId}/components/${componentId}`,
        method: "PATCH",
        body,
      }),
    }),
    getDashboardDraftWidgets: builder.query<
      DashboardDraftWidgetRequest,
      { dashboardDraftId: string }
    >({
      query: ({ dashboardDraftId }) => ({
        url: `/dashboard_drafts/${dashboardDraftId}/widgets`,
        method: "GET",
      }),
    }),
  }),
});
