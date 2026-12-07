import { apiClient } from "./client";
import { profileSchema } from "#/api/schemas/profile.ts";
import { statsSchema } from "#/api/schemas/stats.ts";
import { workExperienceListSchema } from "#/api/schemas/work-experience.ts";
import { projectListSchema } from "#/api/schemas/project.ts";
import { educationListSchema } from "#/api/schemas/education.ts";

/** Fetches the singleton portfolio profile. */
export function getProfile(signal?: AbortSignal) {
  return apiClient("/portfolio/profile/", { schema: profileSchema, signal });
}

/** Fetches aggregated GitHub/Medium stats shown in the terminal footer. */
export function getStats(signal?: AbortSignal) {
  return apiClient("/portfolio/stats/", { schema: statsSchema, signal });
}

/** Fetches all work experiences. */
export function getWorkExperiences(signal?: AbortSignal) {
  return apiClient("/portfolio/work-experience/", { schema: workExperienceListSchema, signal });
}

/** Fetches all projects. */
export function getProjects(signal?: AbortSignal) {
  return apiClient("/portfolio/projects/", { schema: projectListSchema, signal });
}

/** Fetches all education degrees. */
export function getEducation(signal?: AbortSignal) {
  return apiClient("/portfolio/education/", { schema: educationListSchema, signal });
}

/** Absolute URL for the résumé download; usable directly in an anchor href. */
export function getResumeUrl(): string {
  return `${import.meta.env.VITE_API_BASE_URL}/portfolio/profile/resume/`;
}
