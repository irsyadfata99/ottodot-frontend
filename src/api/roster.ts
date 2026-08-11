import { apiRequest } from "./client";
import type { RosterResponse } from "../types";

// Confirmed against roster.controller.ts: response is a wrapper object
// { trial_class_id, confirmed_count, students }, not a bare array.
export function getClassRoster(trialClassId: number): Promise<RosterResponse> {
  return apiRequest<RosterResponse>(`/classes/${trialClassId}/roster`);
}
