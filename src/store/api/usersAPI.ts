import {baseAPI} from "@/src/store/api/baseAPI";
import {IUser} from "@/src/models/IUser";

type GetAllResponseBody = IUser;

export const usersAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<GetAllResponseBody, void>({
      query: () => ({
        url: '/users/me',
        method: 'GET',
      }),
      providesTags: ['Users'],
    }),
  }),
});
