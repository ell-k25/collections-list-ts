import type { Specialization } from "@/entities/Specialization/model/types";

export interface CollectionUser {
  id: string;
  username: string;
}

export interface Company {
  id: string;
  title: string;
  legalName: string;
  description: string;
  imageSrc: string | null;
  inn: string;
  kpp: string;
  createdAt: string;
  updatedAt: string;
}


export interface Collection {
  id: number;
  title: string;
  slug: string;
  description: string;
  imageSrc: string | null;
  isFree: boolean;
  createdAt: string;
  updatedAt: string;
  keywords: string[];
  createdBy: CollectionUser | null;
  company: Company | null;
  specializations: Specialization[];
  questionsCount: number;
  tasksCount: number;
  testQuestionsCount: number;
}

export interface CollectionsResponse {
  data: Collection[];
  total: number;
  page: number;
  limit: number;
}

export interface GetCollectionsParams {
  page?: number;
  limit?: number;
  titleOrDescriptionSearch?: string;
  specializations?: number[];
  keywords?: string[];
  isFree?: boolean;
  companies?: string[];
  authorId?: string;
  createdAtFrom?: string;
  createdAtTo?: string;
}