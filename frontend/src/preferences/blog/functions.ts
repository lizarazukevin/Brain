import { createServerFn } from "@tanstack/react-start";

import { readCookies } from "../readCookies.server";
import { BLOG_PREF_COOKIES, BLOG_PREF_PARSERS } from "./options";

export const getBlogPreferences = createServerFn().handler(() =>
  readCookies(BLOG_PREF_COOKIES, BLOG_PREF_PARSERS),
);
