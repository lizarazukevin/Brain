import { apiClient } from "./client";
import { blogListSchema } from "./schemas/blog";
import { educationListSchema } from "./schemas/education";
import { albumDetailSchema, albumListSchema } from "./schemas/gallery";
import { profileSchema } from "./schemas/profile";
import { projectListSchema } from "./schemas/project";
import { statsSchema } from "./schemas/stats";
import { workExperienceListSchema } from "./schemas/work-experience";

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

/** Fetches all blog entries. **/
export function getBlogs(signal?: AbortSignal) {
  return apiClient("/portfolio/blogs/", { schema: blogListSchema, signal });
}

/** Fetches all albums, newest start first. */
export function getAlbums(signal?: AbortSignal) {
  return apiClient("/portfolio/gallery/albums/", { schema: albumListSchema, signal });
}

/** Fetches one album with its photos. */
export function getAlbum(slug: string, signal?: AbortSignal) {
  return apiClient(`/portfolio/gallery/albums/${slug}/`, { schema: albumDetailSchema, signal });
}
