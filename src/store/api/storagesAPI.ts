import {baseAPI} from "@/src/store/api/baseAPI";
import {IStorage} from "@/src/models/IStorage";

interface GetAllStoragesArgs {
  departmentId: string;
  type?: 'TABLE' | 'CARD' | 'DASHBOARD';
  groupId?: string;
  page?: number;
  size?: number;
  sort?: 'asc' | 'desc';
}

interface GetAllStoragesResponseBody {
  content: IStorage[];
  totalElements: number;
}

export const storagesAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getAllStorages: builder.query<GetAllStoragesResponseBody, GetAllStoragesArgs>({
      query: ({ departmentId, page = 0, size = 20, sort = 'asc', groupId }) => ({
        url: '/storages',
        method: 'GET',
        params: { departmentId, page, size, sort, groupId },
      }),
      providesTags: ['Storages'],
    }),
  }),
});
