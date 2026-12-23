import { createServerFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

import { parseFilter, parseSortOrder, parseTimelineViewMode, PREF_COOKIES } from "./options";

export const getCareerPreferences = createServerFn().handler(() => ({
  view: parseTimelineViewMode(getCookie(PREF_COOKIES.view)),
  filter: parseFilter(getCookie(PREF_COOKIES.filter)),
  sort: parseSortOrder(getCookie(PREF_COOKIES.sort)),
}));
