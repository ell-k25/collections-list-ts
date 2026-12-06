export interface Specialization {
  id: number;
  title: string;
  slug?: string;
  description?: string;
  imageSrc: string | null;
}

export interface Collection {
  id: number;
  title: string;
  description: string;
  imageSrc: string | null;
  isFree: boolean;
  keywords: string[];
  questionsCount: number;
  tasksCount: number;
  testQuestionsCount: number;
  specializations: Specialization[];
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
