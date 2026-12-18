import { baseApi } from "@/shared/api/baseApi";
import type {
  Collection,
  CollectionsResponse,
  GetCollectionsParams,
} from "../model/types";

export const collectionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCollectionsPublic: builder.query<
      CollectionsResponse,
      GetCollectionsParams
    >({
      query: ({
        page = 1,
        limit = 6,
        specializations,
        keywords,
        companies,
        ...filters
      }) => {
        const params: Record<string, string | number | boolean> = {
          page,
          limit,
        };

        if (filters.titleOrDescriptionSearch) {
          params.titleOrDescriptionSearch = filters.titleOrDescriptionSearch;
        }

        if (filters.isFree !== undefined) {
          params.isFree = filters.isFree;
        }

        if (filters.authorId) {
          params.authorId = filters.authorId;
        }

        if (filters.createdAtFrom) {
          params.createdAtFrom = filters.createdAtFrom;
        }

        if (filters.createdAtTo) {
          params.createdAtTo = filters.createdAtTo;
        }

        if (specializations?.length) {
          params.specializations = specializations.join(",");
        }

        if (keywords?.length) {
          params.keywords = keywords.join(",");
        }

        if (companies?.length) {
          params.companies = companies.join(",");
        }

        return {
          url: "/collections/public",
          method: "GET",
          params,
        };
      },
      providesTags: ["Collection"],
    }),
    getCollectionByIdPublic: builder.query<Collection, number>({
      query: (id) => ({
        url: `/collections/${id}/public`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "Collection", id }],
    }),
  }),
});

export const { useGetCollectionsPublicQuery, useGetCollectionByIdPublicQuery } =
  collectionApi;