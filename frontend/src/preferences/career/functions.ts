import { createServerFn } from "@tanstack/react-start";

import { readCookies } from "../readCookies.server";
import { CAREER_PREF_COOKIES, CAREER_PREF_PARSERS } from "./options";

export const getCareerPreferences = createServerFn().handler(() =>
  readCookies(CAREER_PREF_COOKIES, CAREER_PREF_PARSERS),
);
