import { baseApi } from "@/shared/api/baseApi";
import type { Skill, SkillsResponse } from "../model/types";

export const skillApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSkills: builder.query<Skill[], void>({
      async queryFn(_arg, _api, _extraOptions, fetchWithBQ) {
        const limit = 100;
        let page = 1;
        let total = Infinity;

        const allSkills: Skill[] = [];

        while (allSkills.length < total) {
          const result = await fetchWithBQ({
            url: "/skills",
            params: { page, limit },
          });

          if (result.error) {
            return { error: result.error };
          }

          const response = result.data as SkillsResponse;

          allSkills.push(...response.data);
          total = response.total;

          if (response.data.length === 0) {
            break;
          }

          page += 1;
        }

        return { data: allSkills };
      },
    }),
  }),
});

export const { useGetSkillsQuery } = skillApi;