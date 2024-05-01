import {IDraftDashboard} from "@/src/models/IDraftDashboard";
import {baseAPI} from "@/src/store/api/baseAPI";
import {IDashboard} from "@/src/models/IDashboard";

interface GetAllArgs {
  departmentId: string;
  page?: number;
  size?: number;
}

interface GetAllResponseBody {
  content: IDashboard[];
  totalElements: number;
}

type CreateDraftDto = Pick<IDraftDashboard, 'rows' | 'columns' | 'name'> & { departmentId: string };

type CreateDraftFromDashboardDto = { sourceId: string };

export type UpdateDraftDto = Pick<IDraftDashboard, 'draftId' | 'rows' | 'columns' | 'name' | 'description'>;

export const dashboardsAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    createDraft: builder.mutation<Omit<IDraftDashboard, 'description' | 'sourceId'>, CreateDraftDto>({
      query: (body) => ({
        url: '/dashboard_drafts',
        method: 'POST',
        body,
      }),
    }),
    createDraftFromDashboard: builder.mutation<IDraftDashboard, CreateDraftFromDashboardDto>({
      query: (body) => ({
        url: '/dashboard_drafts',
        method: 'POST',
        body,
      }),
    }),
    updateDraft: builder.mutation<Omit<IDraftDashboard, 'sourceId'>, UpdateDraftDto>({
      query: ({ draftId, ...body }) => ({
        url: `/dashboard_drafts/${draftId}`,
        method: 'PUT',
        body,
      }),
    }),
    publishDraft: builder.mutation<Pick<IDraftDashboard, 'sourceId'>, UpdateDraftDto>({
      query: ({ draftId, ...body }) => ({
        url: `/dashboard_drafts/${draftId}`,
        method: 'PUT',
        body,
        params: { publish: true },
      }),
      invalidatesTags: ['Dashboards', 'Dashboard'],
    }),
    getAllDashboards: builder.query<GetAllResponseBody, GetAllArgs>({
      query: ({ departmentId, page = 1, size = 10 }) => ({
        url: '/dashboards',
        method: 'GET',
        params: { departmentId, page, size },
      }),
      providesTags: ['Dashboards'],
    }),
    getDashboardById: builder.query<IDashboard, string>({
      query: (id) => ({
        url: `/dashboards/${id}`,
      }),
      providesTags: ['Dashboard'],
    }),
    deleteDashboardById: builder.mutation<void, string>({
      query: (id) => ({
        url: `/dashboards/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Dashboards'],
    }),
    createDashboard: builder.mutation<void, any>({
      query: (body) => ({
        url: `/dashboards`,
        body,
        method: 'POST',
      }),
      invalidatesTags: ['Dashboards'],
    }),
  }),
});
