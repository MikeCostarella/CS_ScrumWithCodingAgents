// The course glossary: one plain-English definition per term.
//
// Lecture notes mark a term with {{term-id}} (shows the term's name) or
// {{term-id|the words to show}}. The marked words get a dotted underline; hover,
// focus, or tap shows the definition, with links to the Glossary page and to
// the term's reading. Mark the first use of a term in each notes section, not
// every use.
//
// Definitions may use `code` and **bold**. Keep them to two or three sentences.

export interface GlossaryTerm {
  /** Stable id used in {{id}} markup and in #/glossary?s=term-<id>. */
  id: string;
  /** The term as it is listed and shown by default. */
  term: string;
  /** Other names people use for the same thing. */
  aka?: string[];
  def: string;
  /** A resource id (data/resources.ts) for "Learn more". */
  more?: string;
}

export const GLOSSARY: GlossaryTerm[] = [
  // ---- Scrum
  { id: "product-owner", term: "Product Owner", aka: ["PO"], def: "The person who owns the product goal and decides the order of the backlog. Accepts or rejects the work at the Sprint Review.", more: "scrum-guide" },
  { id: "scrum-master", term: "Scrum Master", def: "Runs the Scrum events and keeps the board honest. Removes blockers and orchestrates the team without writing its code.", more: "scrum-guide" },
  { id: "sprint", term: "Sprint", def: "A fixed period, often one or two weeks, in which the team turns a set of backlog items into a usable release.", more: "scrum-guide" },
  { id: "sprint-goal", term: "Sprint goal", def: "The one-sentence reason for a sprint, agreed at Sprint Planning. It decides what to drop when the sprint runs short.", more: "scrum-guide" },
  { id: "backlog", term: "Backlog", aka: ["product backlog"], def: "The ordered list of everything the product might need. On GitHub it is the Backlog column of the board, holding epics and their sub-issues.", more: "scrum-guide" },
  { id: "daily-scrum", term: "Daily Scrum", aka: ["standup"], def: "A 15-minute daily check on progress toward the sprint goal, blockers only. With agents on the team, the board has to be the truth, because the agents are not in the room.", more: "scrum-guide" },
  { id: "sprint-review", term: "Sprint Review", def: "The event where the team shows the release to the Product Owner and stakeholders, who accept it or send work back to the backlog.", more: "scrum-guide" },
  { id: "retrospective", term: "Retrospective", aka: ["retro"], def: "The event at the end of a sprint where the team looks at how it worked and agrees on a few changes. Here those changes become retro-action issues.", more: "scrum-guide" },
  { id: "definition-of-done", term: "Definition of Done", aka: ["DoD"], def: "What every item must meet to count as finished. Here: merged through a green, reviewed pull request, with every box on its acceptance checklist ticked.", more: "scrum-guide" },

  // ---- the backlog on GitHub
  { id: "epic", term: "Epic", def: "A large piece of work, usually one roadmap theme, kept as an issue whose sub-issues are the backlog items.", more: "gh-sub-issues" },
  { id: "sub-issue", term: "Sub-issue", def: "An issue attached under a parent issue. Each backlog item is a sub-issue of its epic, small enough for one branch and one pull request.", more: "gh-sub-issues" },
  { id: "acceptance-checklist", term: "Acceptance checklist", aka: ["acceptance criteria"], def: "The boxes on a story that say what done means for that story. Here it opens with a failing test, so an agent can run the spec.", more: "gh-sub-issues" },
  { id: "scrum-board", term: "Scrum board", aka: ["Project board"], def: "A GitHub Project with the Status columns Backlog, Sprint, In Progress, Feedback and Done, plus Iteration and Sprint Team fields.", more: "gh-projects" },

  // ---- agents
  { id: "coding-agent", term: "Coding agent", def: "An AI tool that reads a repository, plans a change, edits files and runs commands such as tests, then reports what it did. Claude Code and GitHub Copilot are two examples.", more: "claude-code" },
  { id: "agentic-loop", term: "Agentic loop", def: "Understand, plan, execute, test, validate: how an agent delivers a change, as opposed to the prompt-and-retry loop of vibe coding.", more: "claude-code" },
  { id: "brief", term: "Brief", def: "What the developer gives the agent: the story and its checklist, the files that matter, how to run the tests, and what not to change." },
  { id: "plan-mode", term: "Plan mode", def: "Asking an agent for its plan before it edits anything, so a person can approve, correct or stop it.", more: "claude-code" },
  { id: "conventions-file", term: "Conventions file", aka: ["CLAUDE.md", "AGENTS.md"], def: "A file at the root of the repository that tells agents (and new teammates) how this team works: how to build and test, the layout, and the rules.", more: "agents-md" },
  { id: "ai-reviewer", term: "AI reviewer", def: "A bot that comments on every pull request, such as CodeRabbit. Advisory: it blocks nothing by itself, but its comments must be answered.", more: "coderabbit" },

  // ---- the repository
  { id: "draft-pr", term: "Draft pull request", def: "A pull request opened early and marked not ready, so the work is visible while it happens. It cannot be merged until it is marked ready for review.", more: "gh-actions" },
  { id: "build-gate", term: "Build gate", aka: ["required checks"], def: "The checks that must pass on a clean machine before a pull request can merge: build, tests and a secret scan.", more: "gh-actions" },
  { id: "ruleset", term: "Ruleset", def: "A named set of rules on branches such as master: no direct pushes, no force pushes, required checks. Can be exported and imported as JSON.", more: "gh-rulesets" },
  { id: "template-repo", term: "Template repository", def: "A repository marked as a template, so a new repository can start with the same files. TownSquare is one.", more: "gh-template" },

  // ---- the organization
  { id: "organization", term: "Organization", aka: ["GitHub organization", "org"], def: "A shared GitHub account owning repositories, Projects and teams. This course gives each class or team its own.", more: "gh-orgs" },
  { id: "gh-team", term: "Team (GitHub)", def: "A group of organization members that is given access to repositories as a unit. Here, teams carry the Scrum roles.", more: "gh-teams" },
];

export const TERM_BY_ID: Record<string, GlossaryTerm> = Object.fromEntries(GLOSSARY.map((t) => [t.id, t]));

/** {{term-id}} or {{term-id|shown words}} */
export const TERM_PATTERN = /\{\{([a-z0-9-]+)(?:\|([^}]+))?\}\}/;

/** Alphabetical, for the Glossary page. */
export const GLOSSARY_SORTED = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
