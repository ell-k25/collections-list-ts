export interface SpecializationUser {
  id: string;
  username: string;
}

export interface Specialization {
  id: number;
  ownerId: string | null;
  archivedAt: string | null;
  skillIds: number[];
  title: string;
  slug: string;
  description: string;
  imageSrc: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy?: SpecializationUser | null;
}

export interface SpecializationsResponse {
  data: Specialization[];
  total: number;
  page: number;
  limit: number;
}
