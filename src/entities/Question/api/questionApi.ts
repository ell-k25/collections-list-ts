import { baseApi } from "@/shared/api/baseApi";
import type {
  GetQuestionsParams,
  Question,
  QuestionsResponse,
} from "../model/types";
// import type {
//   GetQuestionsParams,
//   Question,
//   QuestionsResponse,
// } from "../model/types";

const buildQuestionsParams = ({
  page = 1,
  limit = 10,
  title,
  titleOrDescription,
  specializationId,
  skills,
  skillFilterMode,
  topics,
  complexity,
  collection,
  article,
  rate,
  keywords,
  specializationSlug,
  createdAtFrom,
  createdAtTo,
  orderBy,
  order,
  random,
}: GetQuestionsParams) => ({
  page,
  limit,

  title: title || undefined,
  titleOrDescription: titleOrDescription || undefined,

  skills: skills?.length ? skills.join(", ") : undefined,
  skillFilterMode: skills?.length ? skillFilterMode : undefined,

  topics: topics?.length ? topics.join(", ") : undefined,
  complexity: complexity?.length ? complexity.join(", ") : undefined,

  collection,
  article,

  rate: rate?.length ? rate.join(", ") : undefined,
  keywords: keywords?.length ? keywords.join(",") : undefined,

  specializationId: specializationId?.length
    ? specializationId.join(",")
    : undefined,
  specializationSlug: specializationSlug || undefined,

  createdAtFrom: createdAtFrom || undefined,
  createdAtTo: createdAtTo || undefined,

  orderBy: orderBy || undefined,
  order: order || undefined,

  random,
});

export const questionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getQuestionsPublic: builder.query<QuestionsResponse, GetQuestionsParams>({
      query: (params) => ({
        url: "/questions/public-questions",
        method: "GET",
        params: buildQuestionsParams(params),
      }),
      providesTags: ["Question"],
    }),

    getQuestionByIdPublic: builder.query<Question, number>({
      query: (id) => ({
        url: `/questions/public-questions/${id}`,
        method: "GET",
      }),
      providesTags: ["Question"],
    }),
  }),
});

export const {
  useGetQuestionsPublicQuery,
  useLazyGetQuestionsPublicQuery,
  useGetQuestionByIdPublicQuery,
} = questionApi;
