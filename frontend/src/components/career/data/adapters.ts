import { glowFor } from "./glow.ts";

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
    employmentType: exp.employment_type,
    glowColor: glowFor(exp.company, "experience"),
    logoUrl: exp.logo_url,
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
    location: "",
    summary: proj.objective,
    description: proj.description,
    skills: proj.skills,
    employmentType: "project",
    glowColor: glowFor(proj.name, "project"),
    logoUrl: proj.logo_url,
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
    employmentType: "degree",
    glowColor: glowFor(edu.institution, "education"),
    logoUrl: edu.logo_url,
    details: details.length > 0 ? details : undefined,
  };
}
