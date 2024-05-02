import {baseAPI} from "@/src/store/api/baseAPI";
import {Activitie} from "@/src/store/counter/activitiesSlice";

interface GetAllArgs {
  userId: string;
  page?: number;
  size?: number;
}

interface GetAllResponseBody {
  content: Activitie[];
  totalElements: number;
}

export const activiesAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getAllActivies: builder.query<GetAllResponseBody, GetAllArgs>({
      query: ({ userId, page = 1, size = 10 }) => ({
        url: '/activities',
        method: 'GET',
        params: { userId, page, size },
      }),
      providesTags: ['Activies'],
    }),
  }),
});
