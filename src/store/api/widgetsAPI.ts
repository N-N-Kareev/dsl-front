import {baseAPI} from "@/src/store/api/baseAPI";
import {IStorage} from "@/src/models/IStorage";
import {DashboardWidget} from "@/src/store/slices/dashboard.slice";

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

export interface HTMLWIdgetsTemplate {
  htmlRootUrl: string
}

export const widgetsAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getWidgetTemplates: builder.query<GetAllStoragesResponseBody, GetAllStoragesArgs>({
      query: ({departmentId, page = 0, size = 20}) => ({
        url: '/widget_templates',
        method: 'GET',
        params: {departmentId, page, size},
      }),
      providesTags: ['Widgets'],
    }),
    getWidgetTemplateHTML: builder.query<HTMLWIdgetsTemplate, GetOneTemplateArgs>({
      query: ({widgetTemplateId, sessionId}) => {

        return {
          url: `/widget_templates/${widgetTemplateId}`,
          params: {sessionId},
          method: 'GET',
        }
      },
      providesTags: ['Widgets'],
    }),
    getWidgetTemplatesHTML: builder.query<GetAllStoragesResponseBody, GetOneArgs>({
      query: ({departmentId, widgetId, dashboardId}) => {

        const apiKey = sessionStorage.getItem('accessToken');

        return {
          url: `/widget_templates/${dashboardId}`,
          method: 'GET',
          params: {widgetId, apiKey},
        }
      },
      providesTags: ['Widgets'],
    }),
    getWidgets: builder.query<GetAllStoragesResponseBody, GetAllStoragesArgs>({
      query: ({departmentId, page = 0, size = 20}) => ({
        url: '/widgets',
        method: 'GET',
        params: {dashboardId: 'c733d5f5-4d0c-476a-aa65-97e791749e20'},
      }),
      providesTags: ['Widgets'],
    }),
    saveWidgets: builder.mutation<GetAllStoragesResponseBody, CreateWidgetArgs>({
      query: ({dashboardId, widgetTemplateId, widget}) => ({
        url: '/widgets',
        method: 'POST',
        body: {
          widgetTemplateId,
          dashboardId,
          name: "widget instance 1",
          x: widget.x,
          y: widget.y,
          width: widget.preferredWidth,
          height: widget.preferredHeight
        },
      }),
      invalidatesTags: ['Widgets'],
    }),
  }),
});
