import {baseAPI} from "@/src/store/api/baseAPI";
import {IDepartment} from "@/src/models/IDepartment";

export interface GetAllResponseBody {
  content: IDepartment[];
}

export const departmentsAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getAll: builder.query<GetAllResponseBody, void>({
      query: () => {
        return {
          url: '/departments',
          method: 'GET',
        };
      },
    }),
  }),
});
