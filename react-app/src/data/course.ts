// Course-level metadata: thesis, outcomes, format, and how the work is judged.
// Rendered on the home page and the syllabus page.

export const COURSE = {
  repo: "CS_ScrumWithCodingAgents",
  title: "Scrum with GitHub and Coding Agents",
  heading: "Scrum with GitHub and Coding Agents",
  siteTitle: "Scrum with GitHub and Coding Agents",
  tagline:
    "Self-directed · Running a software team on GitHub where coding agents do much of the work and Scrum keeps track of all of it",
  audience:
    "For instructors, team leads and Scrum Masters setting up a team, and for the developers who will work in it",
  prerequisites:
    "Git basics (clone, branch, commit, push), a GitHub account, and enough JavaScript or TypeScript to read a small React app. Access to a coding agent such as Claude Code or GitHub Copilot. No prior Scrum experience.",
  status:
    "Draft. A short course whose diagram and modules are written to be reused in the longer courses on Scrum and on agentic software engineering.",
  author: "Mike Costarella",
  org: "Costarella Innovations, LLC",
  contactEmail: "Mike.Costarella@gmail.com",

  /** The sample product every lab works on. */
  product: {
    name: "TownSquare",
    what: "a small community events app made for this course: browse and filter a town's events, see them on a calendar, and submit a new one",
  },

  /** Longer courses this one feeds. */
  related: [
    {
      title: "Software Tools and Practices",
      url: "https://mikecostarella.github.io/MyWebSiteDevelopmentCourse/",
      use: "The full-semester course where this process was first practiced by a class team, on two real applications.",
    },
    {
      title: "Agentic Software Engineering",
      url: "https://mikecostarella.github.io/CS_AgenticSoftwareEngineering/",
      use: "Goes deeper on the agents themselves: how they are built, operated, evaluated and kept in bounds.",
    },
  ],

  thesis:
    "Coding agents can now take a well-written story and deliver a pull request. Whether that helps a team depends less on the agent than on the process around it: a backlog of stories someone could hand off, a plan someone reviews, a gate that decides pass or fail without a meeting, a reviewer who is not the author, and a board that shows where everything is. Scrum on GitHub already provides each of those. This course sets that process up from nothing, then runs it with agents in the loop, so the people decide and review while the agents do much of the typing.",

  premise: [
    "Everything happens on GitHub, in a real organization, on a real product: TownSquare, a small community events app made for the course, with a backlog, tests and a build gate from the first day.",
    "Module 2 sets the organization up from scratch with a script and a checklist, so each new class or team can start clean in an organization of its own.",
  ],

  outcomes: [
    "Explain who decides, who does the work and what records it, when coding agents are part of a Scrum team.",
    "Set up a GitHub organization for a team from scratch: teams and roles, a product repo from a template, rulesets, a Scrum board and the apps it needs.",
    "Turn a roadmap theme into an epic and sub-issues that a teammate or an agent could take without asking questions.",
    "Write an acceptance checklist that opens with a failing test, and a conventions file the agents read first.",
    "Brief a coding agent, review its plan before it edits, and read its diff before anything is committed.",
    "Take a story from branch to merged pull request through a required build gate, an AI review and a human review.",
    "Run the Scrum events on GitHub: planning on the board, a Daily Scrum where the board is the truth, a Sprint Review on a tagged release, and a retrospective whose actions become issues.",
    "Judge an agent's work the way you judge a teammate's: against the acceptance checklist, never by whether it looks right.",
  ],

  format:
    "Seven modules in three units, read in order. The diagram on the home page is the map: each module covers part of it. Each module has lecture topics and a lab sitting of two to four hours on TownSquare; lecture notes are being written, and topics without notes say so. Terms with a dotted underline show their definition; the Glossary collects them all.",

  assessment: [
    "Each lab sitting has a named deliverable that lives on GitHub: an issue, a plan comment, a pull request, a review, a board view or a release.",
    "Checkpoint (Module 2): the organization is set up and verified, and every member has merged one pull request through the gate.",
    "Capstone (Module 7): one full sprint on TownSquare, from Sprint Planning to retro actions, with every story worked by an agent and checked by a person.",
  ],

  outOfScope:
    "Building or evaluating agents themselves, prompt engineering in depth, and Scrum certification material. Agentic Software Engineering covers the agents; this course covers the team process around them.",

  integrity:
    "Agents are the point here, so use them. Every deliverable is a GitHub record (an issue, a plan comment, a pull request, a review) that shows a person made the decisions and checked the work. A pull request nobody read is not finished, whoever wrote it.",
} as const;
