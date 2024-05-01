import {baseAPI} from "@/src/store/api/baseAPI";
import {IStorage} from "@/src/models/IStorage";

interface GetAllStoragesArgs {
  departmentId: string;
  page?: number;
  size?: number;
}

interface GetAllStoragesResponseBody {
  content: IStorage[];
  totalElements: number;
}

export const widgetsAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getWidgetTemplates: builder.query<GetAllStoragesResponseBody, GetAllStoragesArgs>({
      query: ({ departmentId, page = 0, size = 20 }) => ({
        url: '/widget_templates',
        method: 'GET',
        params: { departmentId, page, size },
      }),
      providesTags: ['Widgets'],
    }),
    getWidgets: builder.query<GetAllStoragesResponseBody, GetAllStoragesArgs>({
      query: ({ departmentId, page = 0, size = 20 }) => ({
        url: '/widgets',
        method: 'GET',
        params: { dashboardId: 'c733d5f5-4d0c-476a-aa65-97e791749e20' },
      }),
      providesTags: ['Widgets'],
    }),
  }),
});
