import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

import {
  getAlbums,
  getBlogs,
  getEducation,
  getProfile,
  getProjects,
  getStats,
  getWorkExperiences,
} from "#/api/portfolio";

const STALE_TIME = 30 * 60 * 1000;

function resourceQueryOptions<T>(key: string, fetcher: (signal?: AbortSignal) => Promise<T>) {
  return queryOptions({
    queryKey: [key],
    queryFn: ({ signal }) => fetcher(signal),
    staleTime: STALE_TIME,
  });
}

export const profileQueryOptions = () => resourceQueryOptions("profile", getProfile);
export const workExperiencesQueryOptions = () =>
  resourceQueryOptions("workExperiences", getWorkExperiences);
export const projectsQueryOptions = () => resourceQueryOptions("projects", getProjects);
export const educationQueryOptions = () => resourceQueryOptions("education", getEducation);
export const statsQueryOptions = () => resourceQueryOptions("stats", getStats);
export const blogQueryOptions = () => resourceQueryOptions("blogs", getBlogs);
export const albumsQueryOptions = () => resourceQueryOptions("albums", getAlbums);

/**
 * These resources are preloaded by route loaders, components read them with `useSuspenseQuery`.
 * Data is always defined, failed loads throw to the router's error component instead of handled in component.
 * Failed background fetches keep cached data and does not throw.
 */
export const useProfile = () => useSuspenseQuery(profileQueryOptions());
export const useWorkExperiences = () => useSuspenseQuery(workExperiencesQueryOptions());
export const useProjects = () => useSuspenseQuery(projectsQueryOptions());
export const useEducation = () => useSuspenseQuery(educationQueryOptions());
export const useStats = () => useSuspenseQuery(statsQueryOptions());
export const useBlogs = () => useSuspenseQuery(blogQueryOptions());
export const useAlbums = () => useSuspenseQuery(albumsQueryOptions());
