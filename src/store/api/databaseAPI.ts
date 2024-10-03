import {baseAPI} from "@/src/store/api/baseAPI";
import {IDatabase} from "@/src/models/IDatabase";

interface GetDatabaseStructureArgs {
  storageId: string;
  databaseId: string;
}

interface GetTableDataArgs {
  storageId: string;
  databaseId: string;
  column?: string;
  tableName?: string;
  page?: number;
  size?: number;
  sort?: 'asc' | 'desc';
}

interface GetTableDataResponse {
  content: (string | number)[][];
  totalElements: number;
}

export const databaseAPI = baseAPI.injectEndpoints({
  endpoints: (builder) => ({
    getDatabase: builder.query<IDatabase, GetDatabaseStructureArgs>({
      query: ({ databaseId, storageId }) => ({
        url: `/storages/${storageId}/db/${databaseId}`,
        method: 'GET',
      }),
      providesTags: (result) => (result ? [{ type: 'Databases', id: result.id }] : []),
    }),
    getTableData: builder.query<GetTableDataResponse, GetTableDataArgs>({
      query: ({ databaseId, storageId, column, tableName = 'default', page = 0, size = 20, sort = 'asc' }) => ({
        url: `/storages/${storageId}/db/${databaseId}/tables/${tableName}/data`,
        method: 'GET',
        params: { column, page, size, sort },
      }),
      providesTags: (result, error, args) =>
        result
          ? [
              {
                type: 'DatabaseTableData',
                id: `${args.storageId}_${args.databaseId}}`,
              },
            ]
          : [],
    }),
  }),
});
