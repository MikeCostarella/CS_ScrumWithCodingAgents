import type { UnitDef } from "../types";

// Unit II — one story, start to finish: Understand, Plan, Execute, then Test
// and Validate, each the step of the agentic loop a Scrum habit already covers.

export const UNIT2: UnitDef = {
  number: 2,
  title: "One Story, Start to Finish",
  theme:
    "A single TownSquare story taken all the way through: written so an agent can understand it, planned and reviewed, executed on a branch, then tested and validated before it merges.",
  modules: [
    {
      id: "m03",
      number: 3,
      unit: 2,
      title: "Understand: stories an agent can take",
      subtitle: "Epics, sub-issues, acceptance checklists, and the conventions file",
      overview: [
        "An agent's first step is reading. It reads the story, the epic above it, the roadmap above that, and the repository's documents. Whatever the team kept in its heads instead of in the repo, the agent will get wrong, and so will the next new teammate.",
        "This module writes the backlog so it can be handed off: a theme becomes an epic, the epic gets sub-issues, and each sub-issue gets a branch name, a size, labels and an acceptance checklist that opens with a failing test. It also writes the conventions file the agents read first.",
      ],
      topics: [
        { id: "roadmap-epics", text: "From roadmap theme to epic to sub-issues" },
        { id: "story-shape", text: "The shape of a story anyone could take: symptom, branch, size, labels, checklist" },
        { id: "acceptance-checklist", text: "Acceptance checklists, and why they open with a failing test" },
        { id: "conventions-file", text: "The conventions file: CLAUDE.md or AGENTS.md at the repo root" },
        { id: "refinement", text: "Backlog refinement: keeping the top of the backlog ready" },
      ],
      resources: ["gh-sub-issues", "agents-md", "claude-code"],
      labs: [
        {
          id: "3",
          title: "Write stories an agent can take",
          hours: "~3 h",
          tasks: [
            "Pick one TownSquare epic and split it into three sub-issues, each in the course's story shape.",
            "For each, write an acceptance checklist whose first line is a failing test, named precisely enough that someone else could write it.",
            "Draft or improve the repo's conventions file: how to run the app and the tests, the folder layout, and three rules the agent must follow.",
            "Hand one story to a teammate. Without talking to you, they list every question it leaves open. Fix the story.",
          ],
          deliverable: "Three sub-issues on the board under their epic, and a pull request for the conventions file.",
        },
      ],
    },

    {
      id: "m04",
      number: 4,
      unit: 2,
      title: "Plan: the brief and the plan review",
      subtitle: "Sprint Planning, sizing, the agent's brief, and reviewing its plan before any edit",
      overview: [
        "Sprint Planning is planning out loud: which sub-issues, which team, how big. A good agent does the same thing before it edits, and shows you the plan first. Agentic coding fails loudly and expensively when nobody reviews that plan.",
        "This module runs Sprint Planning on the board, then turns a story into a brief for an agent and reviews the plan it proposes. The architect's sign-off on a shared contract is the same habit with a name on it.",
      ],
      topics: [
        { id: "sprint-planning", text: "Sprint Planning on the board: goal, Iteration, Sprint Team, sizes" },
        { id: "sizing-budget", text: "Sizing is the budget: when a plan outgrows its story" },
        { id: "the-brief", text: "The brief: the story, the files that matter, how to test, what not to touch" },
        { id: "plan-review", text: "Plan review: plan mode, and approving, correcting or stopping a plan" },
        { id: "contract-signoff", text: "Shared contracts: the architect signs off before anyone builds" },
      ],
      resources: ["scrum-guide", "gh-projects", "claude-code"],
      labs: [
        {
          id: "4",
          title: "Plan a sprint and review an agent's plan",
          hours: "~3 h",
          tasks: [
            "Hold Sprint Planning: set the sprint goal, pull stories into Sprint, set Iteration and Sprint Team, and size each one.",
            "Take one story. Write the agent's brief as a comment on the issue.",
            "Ask your coding agent for a plan only, with no edits. Paste the plan into the issue.",
            "Review it: approve, correct or stop it, and say why in one comment. If it outgrew the story's size, split the story instead.",
          ],
          deliverable: "The sprint on the board, and one issue with a brief, the agent's plan and your review.",
        },
      ],
    },

    {
      id: "m05",
      number: 5,
      unit: 2,
      title: "Execute: branch, agent, draft PR",
      subtitle: "One story, one branch, one pull request, with the work visible while it happens",
      overview: [
        "Execute is the step the model is best at, and the one to trust least on its own. Everything after it exists to check it.",
        "This module executes the approved plan: the story branch from the latest master, the agent working in it, the developer reading the diff before each commit, and a draft pull request from the first push, so the board and the PR show what is happening while it happens. The Daily Scrum then runs from the board.",
      ],
      topics: [
        { id: "branch-per-story", text: "One sub-issue, one branch, one pull request" },
        { id: "agent-executes", text: "Letting the agent execute: running tests, reading its own errors" },
        { id: "read-the-diff", text: "Reading the diff before committing: nothing is pushed unread" },
        { id: "draft-pr", text: "Small commits and a draft pull request from the first push" },
        { id: "daily-scrum", text: "The Daily Scrum when some of the work is done by agents" },
      ],
      resources: ["claude-code", "copilot", "gh-projects"],
      labs: [
        {
          id: "5",
          title: "Execute a story with an agent",
          hours: "~3 h",
          tasks: [
            "Create the story branch from the latest master and move the card to In Progress.",
            "Have the agent execute the approved plan, starting with the failing test.",
            "Read every diff before committing. Record one change you rejected or rewrote, and why.",
            "Push early and open a draft pull request linked to the issue. Report at the Daily Scrum from the board.",
          ],
          deliverable: "A draft pull request with small commits naming the story, and a note on what you rejected.",
        },
      ],
    },

    {
      id: "m06",
      number: 6,
      unit: 2,
      title: "Test and Validate: the gate and the review",
      subtitle: "Required checks, the AI reviewer, a human reviewer who is not the author, and the Definition of Done",
      overview: [
        "Test is the gate: required checks on a clean machine that say green or red without a meeting. An agent with tests to run closes its own feedback loop; a repository without a gate cannot be worked on by agents at all.",
        "Validate is the review: tests passing is not the same as doing what was asked. The AI reviewer comments on every pull request; a human reviewer, never the author, checks the result against the acceptance checklist box by box, and only then does a person merge it.",
      ],
      topics: [
        { id: "build-gate", text: "The build gate: required checks on a clean machine" },
        { id: "red-check", text: "A red check: handing the log back to the agent" },
        { id: "ai-reviewer", text: "The AI reviewer: useful, advisory, and answered" },
        { id: "human-review", text: "Human review: the reviewer is never the author" },
        { id: "definition-of-done", text: "The acceptance checklist and the Definition of Done" },
        { id: "merge", text: "Who merges, and why an agent never merges its own work" },
      ],
      resources: ["gh-actions", "gh-rulesets", "coderabbit"],
      labs: [
        {
          id: "6",
          title: "Get it through the gate and the review",
          hours: "~3 h",
          tasks: [
            "Mark your pull request ready for review. If a check goes red, give the log to the agent and fix it on the same branch.",
            "Answer every AI review comment: fix it, or reply with the reason you will not.",
            "Review a teammate's pull request against its acceptance checklist, box by box. Approve or request changes.",
            "Once approved and green, merge it yourself and check that the card moved to Done.",
          ],
          deliverable: "Your merged pull request with every comment answered, and the review you gave a teammate.",
        },
      ],
    },
  ],
};
