import type { Reading } from "./types";

// The keep-this-bookmarked list. Module pages cite entries by id; the
// Resources page renders every entry by category. Everything here is free to read.

export interface ResourceDef extends Reading {
  /** Stable id referenced from ModuleDef.resources. */
  id: string;
  category: "Course path" | "Scrum" | "GitHub organizations" | "GitHub workflow" | "Coding agents";
}

export const RESOURCE_CATEGORIES = [
  "Course path",
  "Scrum",
  "GitHub organizations",
  "GitHub workflow",
  "Coding agents",
] as const;

export const RESOURCES: ResourceDef[] = [
  // ---- Course path ----
  {
    id: "course-stp",
    category: "Course path",
    label: "Software Tools and Practices",
    url: "https://mikecostarella.github.io/MyWebSiteDevelopmentCourse/",
    why: "The full-semester course where this process was first practiced by a class team; its session deck on vibe coding and agentic coding is the origin of this course's diagram.",
  },
  {
    id: "course-ase",
    category: "Course path",
    label: "Agentic Software Engineering",
    url: "https://mikecostarella.github.io/CS_AgenticSoftwareEngineering/",
    why: "The next step: how agents are built, operated, evaluated and kept in bounds.",
  },

  // ---- Scrum ----
  {
    id: "scrum-guide",
    category: "Scrum",
    label: "The Scrum Guide",
    url: "https://scrumguides.org/scrum-guide.html",
    why: "The short, official definition of the roles, events and artifacts. Read it once before Module 1 and again before the capstone.",
  },

  // ---- GitHub organizations ----
  {
    id: "gh-orgs",
    category: "GitHub organizations",
    label: "About organizations (GitHub Docs)",
    url: "https://docs.github.com/en/organizations/collaborating-with-groups-in-organizations/about-organizations",
    why: "What an organization is and what its owners can do. Module 2 starts here.",
  },
  {
    id: "gh-teams",
    category: "GitHub organizations",
    label: "About teams (GitHub Docs)",
    url: "https://docs.github.com/en/organizations/organizing-members-into-teams/about-teams",
    why: "Teams are how the Scrum roles get their permissions in Module 2.",
  },
  {
    id: "gh-education",
    category: "GitHub organizations",
    label: "GitHub Education for teachers",
    url: "https://education.github.com/teachers",
    why: "How a verified teacher gets the GitHub Team plan free for a class organization, which private repositories need for rulesets.",
  },
  {
    id: "ucsb-guide",
    category: "GitHub organizations",
    label: "Setting up a GitHub organization (UCSB CMPSC 156 guide)",
    url: "https://ucsb-cs156.github.io/cs156-guide/2-services/github/2-initial-setup.html",
    why: "Another course that gives each class its own organization; a useful second opinion on the setup steps.",
  },

  // ---- GitHub workflow ----
  {
    id: "gh-template",
    category: "GitHub workflow",
    label: "Creating a template repository (GitHub Docs)",
    url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository",
    why: "TownSquare is a template, so each new organization starts from the same files.",
  },
  {
    id: "gh-rulesets",
    category: "GitHub workflow",
    label: "About rulesets (GitHub Docs)",
    url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets",
    why: "What protects master, and which plans offer rulesets on public and private repositories.",
  },
  {
    id: "gh-rulesets-create",
    category: "GitHub workflow",
    label: "Creating rulesets for a repository (GitHub Docs)",
    url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository",
    why: "Includes importing a ruleset from a JSON file, which is how the setup kit applies the same rules every time.",
  },
  {
    id: "gh-projects",
    category: "GitHub workflow",
    label: "About Projects (GitHub Docs)",
    url: "https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects",
    why: "The Scrum board: fields, views and built-in workflows.",
  },
  {
    id: "gh-sub-issues",
    category: "GitHub workflow",
    label: "Adding sub-issues (GitHub Docs)",
    url: "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/adding-sub-issues",
    why: "How an epic holds its backlog items in Module 3.",
  },
  {
    id: "gh-actions",
    category: "GitHub workflow",
    label: "GitHub Actions documentation",
    url: "https://docs.github.com/en/actions",
    why: "The build gate is a workflow; Module 6 reads TownSquare's.",
  },
  {
    id: "gh-cli",
    category: "GitHub workflow",
    label: "GitHub CLI manual",
    url: "https://cli.github.com/manual/",
    why: "The setup kit is a script of gh commands.",
  },

  // ---- Coding agents ----
  {
    id: "claude-code",
    category: "Coding agents",
    label: "Claude Code documentation",
    url: "https://docs.claude.com/en/docs/claude-code/overview",
    why: "One of the coding agents the labs use, including plan mode and the CLAUDE.md conventions file.",
  },
  {
    id: "copilot",
    category: "Coding agents",
    label: "GitHub Copilot documentation",
    url: "https://docs.github.com/en/copilot",
    why: "The other common choice, and free for verified students and teachers.",
  },
  {
    id: "agents-md",
    category: "Coding agents",
    label: "AGENTS.md",
    url: "https://agents.md/",
    why: "A shared format for the conventions file that many coding agents read first.",
  },
  {
    id: "coderabbit",
    category: "Coding agents",
    label: "CodeRabbit documentation",
    url: "https://docs.coderabbit.ai/",
    why: "The AI reviewer used in the labs, and how a repository gives it its own rules.",
  },
];

export const RESOURCE_BY_ID: Record<string, ResourceDef> = Object.fromEntries(
  RESOURCES.map((r) => [r.id, r]),
);

/** [[resource-id]] inside prose (see components/RichText.tsx). */
export const REF_PATTERN = /\[\[([a-z0-9-]+)\]\]/g;
