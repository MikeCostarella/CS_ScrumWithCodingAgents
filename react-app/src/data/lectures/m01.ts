import type { LectureNotesDef } from "../types";

// Module 1 — The map. One section per lecture topic; keep each topic id in step
// with units/unit1.ts. Inline markup: {{term-id}} or {{term-id|words}} glossary
// terms, `code`, **bold**, *italic*, [[resource-id]].

export const M01_NOTES: LectureNotesDef = {
  moduleId: "m01",
  intro:
    "These notes go with Module 1 and Lab 1. They read the course diagram one lane at a time and make one argument: a team that runs Scrum well on GitHub already has what a coding agent needs, and a team that does not has nothing to hand one. Keep the diagram open beside them ([the flow, full width](#/flow)).",
  sections: [
    {
      topic: "why-process",
      blocks: [
        "A {{coding-agent|coding agent}} can read a repository, plan a change, edit the files, run the tests and open a pull request. Given a clear story, it often does this in minutes. That speed is the reason to care about the process around it: an agent multiplies whatever the team already does, good or bad.",
        "Give an agent a vague story and it will confidently build the wrong thing, end to end, with passing tests. Let nobody review its plan and the first person to notice is the reviewer, after an hour of work. Merge whatever is green and the codebase fills with changes nobody chose. None of these are agent problems. They are the same failures a team has with a new developer who never asks questions, only faster.",
        {
          table: {
            head: ["Without the process", "With it"],
            rows: [
              ["A one-line story; the agent guesses what done means", "An {{acceptance-checklist|acceptance checklist}} that opens with a failing test"],
              ["The agent edits first and explains later", "{{plan-mode|A plan}} a person approves before any edit"],
              ["Green checks mean ready to merge", "Green checks, then a reviewer who is not the author"],
              ["Status lives in people's heads", "The {{scrum-board|Scrum board}} is the truth"],
            ],
            caption: "The same agent, two teams",
          },
        },
      ],
      takeaway: "The agent is not the hard part. The process around it decides whether its speed helps.",
      check: [
        { q: "Why does a vague story cost more with an agent than with a person?", a: "A person usually asks questions before building; an agent builds a complete, plausible answer to its own reading of the story, and the gap shows up only at review." },
      ],
      readings: ["claude-code"],
    },
    {
      topic: "four-lanes",
      blocks: [
        "The diagram has four swimlanes, one per kind of thing that takes part in a sprint.",
        {
          list: [
            "**People**: the {{product-owner}}, the sprint team and its {{scrum-master}}, the developer who owns a story, the reviewer, and the stakeholders at the {{sprint-review}}.",
            "**Coding agents**: the agent that executes a story, and the {{ai-reviewer}} that comments on every pull request.",
            "**Repository**: the roadmap file, the story branch, the commits, the {{draft-pr|pull request}}, the {{build-gate|build gate}}, master and the release.",
            "**Scrum board**: the five Status columns an issue moves through, plus the retro actions that feed the next sprint.",
          ],
        },
        "Read any column of the diagram top to bottom and you get one moment of the sprint seen four ways: who is acting, what the agent is doing, what changed in the repository, and where the card is on the board.",
      ],
      takeaway: "Four swimlanes, one sprint: who acts, what the agent does, what changes in the repo, and where the card sits.",
      check: [
        { q: "In the Gate column, what does each lane show?", a: "People: nothing new yet (the reviewer waits for green). Agents: none, unless a red check sends work back. Repository: the build gate running. Board: the card waiting in Feedback." },
      ],
    },
    {
      topic: "people-decide",
      blocks: [
        "Three rules hold the diagram together.",
        {
          list: [
            "**People own the decisions.** The Product Owner orders the {{backlog|backlog}}. The team commits to a {{sprint-goal|sprint goal}}. A developer owns each story, whoever does the typing. A person approves and merges every pull request.",
            "**Agents work inside a brief.** The {{brief|brief}} is the story, its acceptance checklist, the files that matter, how to test and what not to touch. The agent proposes a plan, a person approves it, and only then does it execute.",
            "**GitHub keeps the record.** Issues, branches, commits and pull requests link to each other, and the board shows where each one is. Nothing important lives only in a chat or in someone's head.",
          ],
          ordered: true,
        },
        { callout: "An agent never merges its own work and never moves its own card to Done. Those two actions are where accountability lives, so they stay with people.", title: "The two things an agent never does", tone: "warning" },
      ],
      takeaway: "People decide, agents work inside a brief, and GitHub keeps the record.",
    },
    {
      topic: "loop-on-events",
      blocks: [
        "The yellow band under the Scrum events is the {{agentic-loop|agentic loop}}: understand, plan, execute, test, validate. Each step lines up with something a Scrum team on GitHub already does.",
        {
          table: {
            head: ["Agentic step", "The Scrum habit that already covers it"],
            rows: [
              ["Understand", "Refinement: an epic, sub-issues and an acceptance checklist; the roadmap; a {{conventions-file|conventions file}}"],
              ["Plan", "Sprint Planning and sizing; plan review before any edit; sign-off on shared contracts"],
              ["Execute", "A branch per story, small commits, a draft pull request from the first push"],
              ["Test", "The build gate: required checks on a clean machine"],
              ["Validate", "Review against the checklist, the AI reviewer, the Sprint Review"],
            ],
          },
        },
        "This is why the process was never overhead. Everything a team writes down for each other is what an agent reads instead of asking.",
      ],
      takeaway: "Each step of the agentic loop is a Scrum habit the team already has; the agent just relies on it more.",
      readings: ["scrum-guide"],
    },
    {
      topic: "return-paths",
      blocks: [
        "Three red dashed arrows send work back for another pass. They are not failures; they are the process working.",
        {
          list: [
            "**Red check: fix it.** A required check fails. The developer gives the log to the agent, which fixes it on the same branch, and the push reruns the gate.",
            "**Changes requested.** The reviewer's comments go to the developer, who decides what to change and re-briefs the agent. The developer, not the agent, answers the reviewer.",
            "**Into the next sprint.** Retro actions and work the stakeholders sent back go to the Backlog, where the Product Owner orders them for the next Sprint Planning.",
          ],
        },
        "There is a fourth, smaller loop inside the Build column: the agent proposes a plan, the developer approves, corrects or stops it, and the agent tries again. It is the cheapest return path on the diagram, which is why it comes first.",
      ],
      takeaway: "Return paths are the process catching problems early; the cheapest one is plan review.",
    },
    {
      topic: "townsquare",
      blocks: [
        "Every lab works on TownSquare, a small community events app made for this course. People browse a town's events, filter them by category and date, see them on a calendar, and submit new ones.",
        "It was chosen to be easy to set up and hard to get subtly right. It installs with Node alone, with no database or keys, so a new team is working on the first day. Its events live as JSON in the repository, so the data format is a shared contract two teams depend on. And its date and recurrence logic is exactly where an agent's work tends to look right while being wrong, which is what the tests and the review are there to catch.",
        { callout: "TownSquare is a template repository. Each new class or team creates its own copy in its own organization in Module 2, so its backlog and history start clean.", title: "One copy per team", tone: "aside" },
      ],
      takeaway: "TownSquare is small enough to install in minutes and tricky enough that the gate and the review matter.",
    },
  ],
};
