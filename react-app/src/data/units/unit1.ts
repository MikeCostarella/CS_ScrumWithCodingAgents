import type { UnitDef } from "../types";

// Unit I — the map and the team: the whole process on one page, then the
// GitHub organization it runs in, set up from nothing.

export const UNIT1: UnitDef = {
  number: 1,
  title: "The Map and the Team",
  theme:
    "The whole process on one diagram, then the GitHub organization it runs in, set up from scratch so the next class or team can do the same.",
  modules: [
    {
      id: "m01",
      number: 1,
      unit: 1,
      title: "The map",
      subtitle: "Who decides, who does the work, and what keeps the record",
      overview: [
        "A coding agent can turn a clear story into a pull request in minutes. A team that hands agents unclear stories, never reviews their plans and merges whatever passes will produce a lot of code quickly and find out later what it does. The difference is the process around the agent, and Scrum on GitHub already has one.",
        "This module reads the course diagram lane by lane. People own the decisions: the Product Owner orders the backlog, a developer owns each story, a reviewer approves each merge. Coding agents do the work inside a brief. The repository and the Scrum board record every step, so anyone can trace a feature from a roadmap theme to a tagged release.",
        "The two bands at the top of the diagram carry the main idea of the course: each Scrum event already covers a step of the agentic loop. Sprint Planning is planning out loud, the build gate is the Test step, review and the Sprint Review are Validate. A team that practices these with each other can hand work to an agent; a team that does not has nothing to hand over.",
      ],
      topics: [
        { id: "why-process", text: "Why the process matters more than the agent" },
        { id: "four-lanes", text: "The four lanes: people, coding agents, the repository and the Scrum board" },
        { id: "people-decide", text: "People decide, agents do the work, GitHub keeps the record" },
        { id: "loop-on-events", text: "The agentic loop, mapped onto the Scrum events" },
        { id: "return-paths", text: "The return paths: red checks, requested changes and retro actions" },
        { id: "townsquare", text: "TownSquare, the product every lab works on" },
      ],
      resources: ["scrum-guide", "claude-code", "copilot"],
      labs: [
        {
          id: "1",
          title: "Walk the map",
          hours: "~2 h",
          tasks: [
            "Open the diagram on the home page and hover over every box in one lane. In your own words, write one sentence per box on what happens there.",
            "Open the TownSquare repository and its board. For each lane of the diagram, find one real thing it stands for: a role, a file, a column, a check.",
            "Pick one return path on the diagram and describe a situation where it would be used on TownSquare.",
            "List three places in the diagram where a person, not an agent, has to make the call, and say why.",
          ],
          deliverable: "MAP.md in your notes: the lane walk, the TownSquare examples, one return path, and the three human checkpoints.",
        },
      ],
      callouts: [
        {
          kind: "scope",
          title: "What this course is not",
          body: "It does not teach how to build an agent or tune prompts. It teaches the team process that makes agents useful and safe to work with.",
        },
      ],
    },

    {
      id: "m02",
      number: 2,
      unit: 1,
      title: "Set up the organization from scratch",
      subtitle: "One GitHub organization per class or team: teams, a product repo, rulesets, a board and the apps",
      overview: [
        "Every class or team gets a GitHub organization of its own. It holds the people, the product repository, the Scrum board and the history of every sprint, and at the end of the term it can be archived without touching the next group.",
        "This module sets one up in order, as if nothing existed: create the organization, choose public or private and check what that means for the plan, add the teams that carry the Scrum roles, create the product repo from its template, import the rulesets, build the board with its fields and views, install the apps, and invite the members. Most of it is a script in the course's setup kit; the steps GitHub only offers in a browser are on a checklist.",
        "Every step has two forms: do it, and verify it. On an organization that already exists, run the verify form. It is also how a new organization is checked after setup.",
      ],
      topics: [
        { id: "org-per-class", text: "One organization per class or team, and naming them" },
        { id: "plan-visibility", text: "Public or private: what the plan changes, and the free Team plan for teachers" },
        { id: "teams-roles", text: "Teams carry the Scrum roles; permissions come from the team" },
        { id: "repo-template", text: "The product repo from a template: what comes ready on day one" },
        { id: "rulesets-json", text: "Rulesets as JSON: protecting master the same way every time" },
        { id: "board-setup", text: "The Scrum board: Status columns, Iteration and Sprint Team fields, views and auto-add" },
        { id: "apps-agents", text: "Apps and agents: the AI reviewer and the coding agents members use" },
        { id: "setup-kit", text: "The setup kit: a script for what the API can do, a checklist for the rest" },
        { id: "verify-existing", text: "Verify mode: checking an organization that already exists" },
        { id: "end-of-term", text: "End of term: read-only members, archived repos, a record that stays" },
      ],
      figure: "setup",
      resources: ["gh-orgs", "gh-teams", "gh-education", "gh-template", "gh-rulesets", "gh-rulesets-create", "gh-projects", "gh-cli", "ucsb-guide"],
      labs: [
        {
          id: "2a",
          title: "Run the setup kit",
          hours: "~3 h",
          tasks: [
            "Read the setup kit's script before running it, and list what it will create.",
            "Run it in dry-run mode against your organization and compare the output with your list.",
            "Run it for real, then work through the browser checklist: board fields and views, the auto-add workflow, the app installs.",
            "Run the verify step and fix anything it reports.",
          ],
          deliverable: "A verify report with every line passing, and the organization's URL.",
        },
        {
          id: "2b",
          title: "Invite, assign, and prove the gate",
          hours: "~2 h",
          tasks: [
            "Invite the members and put each one on the team for their role.",
            "Have one non-admin member try to push straight to master, and record the refusal.",
            "Each member opens a first pull request (their name in CONTRIBUTORS.md) and merges it through the gate after one review.",
          ],
          deliverable: "The refused push and one merged pull request per member, linked from the setup issue.",
        },
      ],
      callouts: [
        {
          kind: "note",
          title: "Already have an organization?",
          body: "Run every step in its verify form. Give anything new for the course its own names, so it cannot collide with a board, team or repository another group is still using.",
        },
      ],
      checkpoint: "The organization passes its verify report, and every member has merged one pull request through the gate.",
    },
  ],
};
