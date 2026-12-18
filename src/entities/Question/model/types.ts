import type { Specialization } from "@/entities/Specialization/model/types";

export interface QuestionUser {
  id: string;
  username: string;
}

export interface QuestionSkill {
  id: number;
  title: string;
  description: string;
  imageSrc: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface QuestionTopic {
  id: number;
  title: string;
  description: string;
  imageSrc: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Question {
  id: number;
  title: string;
  slug: string;
  description: string;
  code: string | null;
  imageSrc: string | null;
  keywords: string[];
  longAnswer: string | null;
  shortAnswer: string | null;
  status: string;
  rate: number;
  complexity: number;

  createdById: string;
  updatedById: string;
  createdBy: QuestionUser | null;
  updatedBy: QuestionUser | null;

  questionSpecializations: Specialization[];
  questionSkills: QuestionSkill[];
  questionTopics: QuestionTopic[];

  createdAt: string;
  updatedAt: string;
}

export interface QuestionsResponse {
  total: number;
  page: number;
  limit: number;
  data: Question[];
}

export interface GetQuestionsParams {
  page?: number;
  limit?: number;

  title?: string;
  titleOrDescription?: string;

  skills?: number[];
  skillFilterMode?: "ALL" | "ANY";

  topics?: number[];
  complexity?: number[];

  collection?: number;
  article?: number;

  rate?: number[];
  keywords?: string[];

  specializationId?: number[];
  specializationSlug?: string;

  createdAtFrom?: string;
  createdAtTo?: string;

  orderBy?: string;
  order?: "ASC" | "DESC";

  random?: boolean;
}

export interface QuestionFilters {
  titleOrDescription: string;
  specializationId: number[];
  skills: number[];
  complexity: number[];
  rate: number[];
}

export type QuestionNavigationState =
  | {
      source: "collection";
      collectionId: number;
      questionIds: number[];
    }
  | {
      source: "questions";
      page: number;
      limit: number;
      total: number;
      filters: QuestionFilters;
      questionIds: number[];
    };
