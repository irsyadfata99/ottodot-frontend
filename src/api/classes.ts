import { apiRequest } from "./client";
import type { TrialClassWithAvailability } from "../types";

export function getClasses(): Promise<TrialClassWithAvailability[]> {
  return apiRequest<TrialClassWithAvailability[]>("/classes");
}
