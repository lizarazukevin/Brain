import { glowFor } from "./glow";
import { getPillStyle } from "./pillStyle";

/** API records -> TimelineItem. */
import type { WorkExperience, Project, Education, Attachments, Publishable } from "#/api/schemas";
import type { TimelineItem } from "./types";

const sharedFields = (x: Publishable & Attachments): Publishable & Attachments => ({
  url: x.url,
  slug: x.slug,
  status: x.status,
  links: x.links,
  media: x.media,
  files: x.files,
});

/** The type color for chrome, and the company aura, which falls back to it. */
function colorFields(name: string, type: TimelineItem["type"], employmentType?: string) {
  const pill = getPillStyle({ type, employmentType });
  return { employmentType, pill, glowColor: glowFor(name, pill.color) };
}

export function adaptWorkExperience(exp: WorkExperience): TimelineItem {
  return {
    ...sharedFields(exp),
    id: `exp-${exp.id}`,
    type: "experience",
    title: exp.role,
    subtitle: exp.company,
    startDate: exp.start_date,
    endDate: exp.end_date,
    location: exp.location,
    summary: exp.objective,
    description: exp.description,
    skills: exp.skills,
    logoUrl: exp.logo_url,
    ...colorFields(exp.company, "experience", exp.employment_type),
  };
}

export function adaptProject(proj: Project): TimelineItem {
  return {
    ...sharedFields(proj),
    id: `proj-${proj.id}`,
    type: "project",
    title: proj.name,
    subtitle: "",
    startDate: proj.start_date,
    endDate: proj.end_date,
    location: "Remote",
    summary: proj.objective,
    description: proj.description,
    skills: proj.skills,
    logoUrl: proj.logo_url,
    ...colorFields(proj.name, "project", "project"),
  };
}

export function adaptEducation(edu: Education): TimelineItem {
  const details = [
    ...(edu.major ? [{ label: "Major", value: edu.major }] : []),
    ...(edu.minor ? [{ label: "Minor", value: edu.minor }] : []),
    ...(edu.gpa != null ? [{ label: "GPA", value: edu.gpa.toFixed(2) }] : []),
  ];
  return {
    ...sharedFields(edu),
    id: `edu-${edu.id}`,
    type: "education",
    title: edu.degree_title,
    subtitle: edu.institution,
    startDate: edu.start_date,
    endDate: edu.end_date,
    location: edu.location,
    summary: "",
    description: edu.description,
    skills: [],
    logoUrl: edu.logo_url,
    details: details.length > 0 ? details : undefined,
    ...colorFields(edu.institution, "education", "degree"),
  };
}
