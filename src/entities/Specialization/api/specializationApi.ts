import { baseApi } from "@/shared/api/baseApi";
import type {
  Specialization,
  SpecializationsResponse,
} from "../model/types";

export const specializationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSpecializations: builder.query<Specialization[], void>({
      async queryFn(_arg, _api, _extraOptions, fetchWithBQ) {
        const limit = 100;
        let page = 1;
        let total = Infinity;

        const allSpecializations: Specialization[] = [];

        while (allSpecializations.length < total) {
          const result = await fetchWithBQ({
            url: "/specializations",
            params: { page, limit },
          });

          if (result.error) {
            return { error: result.error };
          }

          const response = result.data as SpecializationsResponse;

          allSpecializations.push(...response.data);
          total = response.total;

          if (response.data.length === 0) {
            break;
          }

          page += 1;
        }

        return { data: allSpecializations };
      },
    }),
  }),
});

export const { useGetSpecializationsQuery } = specializationApi;