import type { UnitDef } from "../types";

// Unit III — ship and improve: a tagged release, the Sprint Review, the
// retrospective, and the capstone sprint.

export const UNIT3: UnitDef = {
  number: 3,
  title: "Ship and Improve",
  theme:
    "Release what the sprint finished, show it to the people it is for, look honestly at how the team and its agents worked, and run one whole sprint end to end.",
  modules: [
    {
      id: "m07",
      number: 7,
      unit: 3,
      title: "Release and inspect",
      subtitle: "Tag and deploy, the Sprint Review, the retrospective, and a full sprint",
      overview: [
        "At the end of the sprint the merged work is tagged and deployed together, so every team demonstrates the same build. The Product Owner and stakeholders accept it or send work back to the backlog.",
        "Then the retrospective: what helped, what hurt, and how the agents were briefed and checked. Agreed changes become retro-action issues on the same board. The capstone runs one whole sprint on TownSquare this way, from Sprint Planning to retro actions.",
      ],
      topics: [
        { id: "tag-deploy", text: "Tag and deploy: one build for everyone to demo" },
        { id: "sprint-review", text: "The Sprint Review: the Product Owner validates the sprint" },
        { id: "retrospective", text: "The retrospective, including how the agents were briefed and checked" },
        { id: "retro-actions", text: "Retro actions become issues on the same board" },
        { id: "board-evidence", text: "Reading a sprint back from the board and the pull requests" },
      ],
      resources: ["scrum-guide", "gh-projects"],
      labs: [
        {
          id: "7",
          title: "Capstone: one full sprint",
          hours: "~4 h",
          tasks: [
            "Plan a short sprint on TownSquare with your team.",
            "Take every story through the flow: brief, plan review, execution, gate, review, merge.",
            "Tag and deploy the release, and demonstrate it at a Sprint Review.",
            "Hold the retrospective and promote at least two retro actions to issues.",
          ],
          deliverable: "A tagged release, the board at sprint end, and the retro-action issues.",
        },
      ],
      checkpoint: "One full sprint on TownSquare, from Sprint Planning to retro actions, with every story worked by an agent and checked by a person.",
    },
  ],
};
