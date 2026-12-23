import { createServerFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";

import { parseViewMode, PREF_COOKIES } from "./options";

export const getTimelinePreferences = createServerFn().handler(() => ({
  view: parseViewMode(getCookie(PREF_COOKIES.view)),
}));
