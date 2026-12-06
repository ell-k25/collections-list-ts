import type { Specialization } from "./types";

export interface SpecializationsResponse {
  data: Specialization[];
  total: number;
  page: number;
  limit: number;
}
