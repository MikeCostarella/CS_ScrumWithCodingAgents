import type { FlowNodeId } from "../components/figures/ScrumAgentFlow";
import type { SetupNodeId } from "../components/figures/ScrumSetupFlow";
import { withQuery, type FlowTarget } from "../lib/flowTarget";

/**
 * Details and actions behind each box of the two course diagrams: what to do,
 * where to do it on GitHub, the gh commands that do it, and how to check it.
 * Every value is built from the reader's org, repo and template.
 *
 * Commands are written for Windows PowerShell (one command per line, no &&).
 * CAPITALIZED words such as ISSUE_NUMBER are placeholders to replace; angle
 * brackets are avoided because PowerShell reads < as redirection.
 */

export interface ActionLink { label: string; href: string }
export interface ActionCode { label: string; code: string }
export interface NodeActions {
  /** Steps in order, short sentences. */
  steps: string[];
  /** Open the right page on GitHub, pre-filled where GitHub allows it. */
  links?: ActionLink[];
  /** gh / git commands that do the step. */
  commands?: ActionCode[];
  /** Commands that check the step was done. */
  verify?: ActionCode[];
  /** True when a coding agent may do this step from a brief. */
  agent?: boolean;
  /** The agent's own steps for its brief, when they differ from the person's steps; no commands are added then. */
  agentSteps?: string[];
  /** A caution shown above the actions. */
  caution?: string;
}

type Build<Id extends string> = (t: FlowTarget) => Partial<Record<Id, NodeActions>>;

const gh = (t: FlowTarget) => `https://github.com/${t.org}/${t.repo}`;
const SITE = "https://mikecostarella.github.io/CS_ScrumWithCodingAgents/";

// ---------------------------------------------------------------- Sprint 0

export const SETUP_ACTIONS: Build<SetupNodeId> = (t) => {
  const [tOwner = "", tName = ""] = t.template.split("/");
  const R = `${t.org}/${t.repo}`;
  return {
    owner: {
      steps: [
        "Decide who owns the organization: two or three people, so it never depends on one account.",
        "Every owner turns on two-factor authentication before the organization is created.",
      ],
      links: [
        { label: "Your organizations", href: "https://github.com/settings/organizations" },
        { label: "Your two-factor settings", href: "https://github.com/settings/security" },
      ],
      verify: [{ label: "List the owners", code: `gh api "orgs/${t.org}/members?role=admin" --jq ".[].login"` }],
    },
    org: {
      caution: "A browser step: GitHub's API cannot create an organization from a personal account.",
      steps: [
        "Create the organization, named for the class or team and the term.",
        "Choose the plan. On the Free plan, rulesets protect public repositories only; teachers can get GitHub Team free through GitHub Education.",
        "In the org's Settings → Authentication security, require two-factor authentication.",
        "Set the base member permission to No permission, so access comes only from teams.",
      ],
      links: [
        { label: "Create an organization", href: "https://github.com/account/organizations/new" },
        { label: "GitHub Education", href: "https://education.github.com/" },
        { label: "The org's settings", href: `https://github.com/organizations/${t.org}/settings/profile` },
      ],
      verify: [
        {
          label: "Plan, 2FA and base permission",
          code: `gh api orgs/${t.org} --jq '{plan: .plan.name, two_factor: .two_factor_requirement_enabled, base: .default_repository_permission}'`,
        },
      ],
    },
    roles: {
      steps: [
        "Name the Product Owner, the Scrum Master and the developers, and the sprint teams if there are several.",
        "Write them in the setup issue, so the teams in the next step have a source to check against.",
      ],
    },
    teams: {
      steps: ["Create one team per role and per sprint team.", "Keep teams closed (visible to members), never secret."],
      links: [
        { label: "New team", href: `https://github.com/orgs/${t.org}/new-team` },
        { label: "The org's teams", href: `https://github.com/orgs/${t.org}/teams` },
      ],
      commands: [
        {
          label: "Create the role teams (PowerShell)",
          code: [
            `gh api orgs/${t.org}/teams -f name="Product Owner" -f privacy=closed`,
            `gh api orgs/${t.org}/teams -f name="Scrum Masters" -f privacy=closed`,
            `gh api orgs/${t.org}/teams -f name="Developers" -f privacy=closed`,
          ].join("\n"),
        },
      ],
      verify: [{ label: "List the teams", code: `gh api orgs/${t.org}/teams --jq ".[].slug"` }],
      agent: true,
    },
    repo: {
      steps: [
        "Create the product repo from the template, owned by the organization.",
        "Give each team its access: write for developers and the Product Owner (who edits ROADMAP.md by pull request), maintain for the Scrum Masters.",
      ],
      links: [
        {
          label: "New repo from the template (pre-filled)",
          href: withQuery("https://github.com/new", {
            template_owner: tOwner,
            template_name: tName,
            owner: t.org,
            name: t.repo,
            visibility: "public",
          }),
        },
        { label: "The repo's collaborators and teams", href: `${gh(t)}/settings/access` },
      ],
      commands: [
        { label: "Create it from the template (PowerShell)", code: `gh repo create ${R} --template ${t.template} --public --clone` },
        {
          label: "Team access",
          code: [
            `gh api -X PUT orgs/${t.org}/teams/developers/repos/${R} -f permission=push`,
            `gh api -X PUT orgs/${t.org}/teams/product-owner/repos/${R} -f permission=push`,
            `gh api -X PUT orgs/${t.org}/teams/scrum-masters/repos/${R} -f permission=maintain`,
          ].join("\n"),
        },
      ],
      verify: [{ label: "Teams on the repo", code: `gh api repos/${R}/teams --jq '.[] | [.slug, .permission] | @tsv'` }],
      agent: true,
    },
    conventions: {
      steps: [
        "Read CLAUDE.md (or AGENTS.md) as a new teammate would: install, build, test, branch and commit rules, what not to touch.",
        "Fix anything out of date by pull request, like any other change.",
      ],
      links: [
        { label: "View CLAUDE.md", href: `${gh(t)}/blob/master/CLAUDE.md` },
        { label: "Edit CLAUDE.md", href: `${gh(t)}/edit/master/CLAUDE.md` },
      ],
      verify: [{ label: "It exists on master", code: `gh api repos/${R}/contents/CLAUDE.md --jq .path` }],
      agent: true,
    },
    rules: {
      caution: "People only. An agent never edits rulesets: they are what keep its work behind review.",
      steps: [
        "Import the ruleset JSON that came with the template, targeting master.",
        "It blocks direct and force pushes, requires a pull request with one approval, and requires the build gate's checks.",
        "Set enforcement to Active, with no bypass list.",
      ],
      links: [{ label: "The repo's rulesets (Import a ruleset)", href: `${gh(t)}/settings/rules` }],
      commands: [
        {
          label: "Import it from your clone, if the template ships the JSON (PowerShell)",
          code: `cd ${t.repo}\ngh api -X POST repos/${R}/rulesets --input .github/rulesets/protect-master.json`,
        },
      ],
      verify: [{ label: "Rulesets and enforcement", code: `gh api repos/${R}/rulesets --jq '.[] | [.name, .enforcement] | @tsv'` }],
    },
    board: {
      steps: [
        "Create an organization project for the product and link it to the repo.",
        "Edit the Status field so its options are Backlog, Sprint, In Progress, Feedback, Done.",
      ],
      links: [{ label: "The org's projects", href: `https://github.com/orgs/${t.org}/projects` }],
      commands: [
        {
          label: "Create and link the project (PowerShell)",
          code: [
            "gh auth refresh -s project",
            `gh project create --owner ${t.org} --title "${t.repo} Scrum"`,
            `gh project link PROJECT_NUMBER --owner ${t.org} --repo ${R}`,
          ].join("\n"),
        },
      ],
      verify: [{ label: "Projects in the org", code: `gh project list --owner ${t.org}` }],
      agent: true,
    },
    fields: {
      caution: "Mostly a browser step: iteration fields, views and the auto-add workflow are set in the project itself.",
      steps: [
        "Add an Iteration field with two-week sprints, and a Sprint Team single-select field.",
        "Add the views: Board (by Status), Table, and Roadmap (by Iteration).",
        "In the project's Workflows, turn on Auto-add to project for this repo's issues, so new issues land in Backlog.",
      ],
      links: [{ label: "The org's projects", href: `https://github.com/orgs/${t.org}/projects` }],
      commands: [
        {
          label: "The Sprint Team field (PowerShell)",
          code: `gh project field-create PROJECT_NUMBER --owner ${t.org} --name "Sprint Team" --data-type SINGLE_SELECT --single-select-options "Team A,Team B"`,
        },
      ],
      verify: [{ label: "The project's fields", code: `gh project field-list PROJECT_NUMBER --owner ${t.org}` }],
    },
    rabbit: {
      caution: "An owner approves the install and the permissions it asks for.",
      steps: [
        "Install the AI reviewer app on the product repo only, not on every repository.",
        "Add the repository's review rules to its configuration file by pull request.",
      ],
      links: [
        { label: "CodeRabbit on GitHub", href: "https://github.com/apps/coderabbitai" },
        { label: "The org's installed apps", href: `https://github.com/organizations/${t.org}/settings/installations` },
      ],
      verify: [{ label: "Apps installed in the org", code: `gh api orgs/${t.org}/installations --jq ".installations[].app_slug"` }],
    },
    verify: {
      steps: [
        "Run every check below and compare with the setup issue.",
        "Anything that fails goes back to its own box: fix it there and run the checks again.",
      ],
    },
    members: {
      steps: [
        "Invite each member by adding them to the team for their role; GitHub sends the invitation.",
        "Each member accepts the invitation in the browser.",
      ],
      links: [{ label: "The org's people", href: `https://github.com/orgs/${t.org}/people` }],
      commands: [
        { label: "Invite into a team (PowerShell)", code: `gh api -X PUT orgs/${t.org}/teams/developers/memberships/USERNAME` },
      ],
      verify: [
        { label: "Developers", code: `gh api orgs/${t.org}/teams/developers/members --jq ".[].login"` },
        { label: "Invitations still pending", code: `gh api orgs/${t.org}/invitations --jq ".[].login"` },
      ],
    },
    agents: {
      steps: [
        "Clone the repo and open your coding agent in that folder.",
        "Ask it to read CLAUDE.md and summarize how to build, test and branch; correct it where it is wrong.",
        "The agent works with your access: it never merges, never pushes to master and never changes settings.",
      ],
      links: [{ label: "Claude documentation", href: "https://docs.claude.com" }],
      commands: [{ label: "Clone and start (PowerShell)", code: `gh repo clone ${R}\ncd ${t.repo}\nclaude` }],
    },
    firstpr: {
      steps: [
        "Prove the rule: commit straight on master and try to push. It must be refused.",
        "Undo that commit, then add your name to CONTRIBUTORS.md on a branch and open a pull request.",
        "A teammate reviews it, the gate goes green, and you merge it.",
      ],
      links: [
        {
          label: "Open the pull request (pre-filled)",
          href: withQuery(`${gh(t)}/compare/master...add-USERNAME`, {
            quick_pull: "1",
            title: "Add USERNAME to CONTRIBUTORS.md",
          }),
        },
      ],
      commands: [
        {
          label: "The refused push (PowerShell, in your clone)",
          code: [
            "git switch master",
            "git pull",
            'git commit --allow-empty -m "Direct push test"',
            "git push origin master",
            "git reset --hard origin/master",
          ].join("\n"),
        },
        {
          label: "Your first pull request",
          code: [
            "git switch -c add-USERNAME",
            "notepad CONTRIBUTORS.md",
            'git commit -am "Add USERNAME to CONTRIBUTORS.md"',
            "git push -u origin add-USERNAME",
            "gh pr create --base master --fill",
          ].join("\n"),
        },
      ],
      verify: [{ label: "Merged first pull requests", code: `gh pr list --repo ${R} --state merged --search CONTRIBUTORS --json number,author` }],
    },
    backlog: {
      steps: [
        "The Product Owner writes each ROADMAP.md theme as an epic issue.",
        "Under each epic, the first stories are sub-issues; auto-add puts them in Backlog.",
        "Then the sprint diagram takes over, at Refinement.",
      ],
      links: [
        { label: "New epic issue", href: withQuery(`${gh(t)}/issues/new`, { title: "Epic: THEME" }) },
        { label: "Edit ROADMAP.md", href: `${gh(t)}/edit/master/ROADMAP.md` },
        { label: "The sprint diagram", href: `${SITE}#/flow` },
      ],
      commands: [
        {
          label: "An epic and a first story (PowerShell)",
          code: [
            `gh issue create --repo ${R} --title "Epic: THEME" --body "From ROADMAP.md"`,
            `gh issue create --repo ${R} --title "STORY TITLE" --parent EPIC_NUMBER --body "Acceptance: a failing test first, then..."`,
          ].join("\n"),
        },
      ],
      verify: [{ label: "Open issues", code: `gh issue list --repo ${R}` }],
      agent: true,
    },
  };
};

// ------------------------------------------------------------- the sprint

export const SPRINT_ACTIONS: Build<FlowNodeId> = (t) => {
  const R = `${t.org}/${t.repo}`;
  const board = `https://github.com/orgs/${t.org}/projects`;
  return {
    po: {
      steps: ["Order the themes in ROADMAP.md by pull request.", "Order the top of the Backlog column so the next stories are the most valuable."],
      links: [
        { label: "Edit ROADMAP.md", href: `${gh(t)}/edit/master/ROADMAP.md` },
        { label: "The board", href: board },
      ],
    },
    roadmap: {
      steps: ["Each theme is an epic issue; its backlog items are the epic's sub-issues."],
      links: [
        { label: "View ROADMAP.md", href: `${gh(t)}/blob/master/ROADMAP.md` },
        { label: "New epic issue", href: withQuery(`${gh(t)}/issues/new`, { title: "Epic: THEME" }) },
      ],
      commands: [{ label: "An epic (PowerShell)", code: `gh issue create --repo ${R} --title "Epic: THEME" --body "From ROADMAP.md"` }],
      agent: true,
    },
    backlog: {
      steps: [
        "Refine the top stories: small, ordered, a size, and an acceptance checklist that opens with a failing test.",
        "Each story is a sub-issue of its epic.",
      ],
      links: [
        { label: "New story", href: withQuery(`${gh(t)}/issues/new`, { title: "STORY TITLE", body: "Parent: #EPIC_NUMBER\n\n## Acceptance\n- [ ] A failing test for...\n- [ ] ..." }) },
        { label: "The board", href: board },
      ],
      commands: [
        {
          label: "A story under its epic (PowerShell)",
          code: `gh issue create --repo ${R} --title "STORY TITLE" --parent EPIC_NUMBER --body "Acceptance: a failing test first, then..."`,
        },
      ],
      agent: true,
    },
    plan: {
      steps: ["Agree the sprint goal.", "Pull the committed sub-issues into Sprint; set Iteration and Sprint Team; size each one."],
      links: [{ label: "The board", href: board }],
      commands: [{ label: "What is on the board (PowerShell)", code: `gh project item-list PROJECT_NUMBER --owner ${t.org} --limit 50` }],
    },
    sprint: {
      steps: ["The sprint backlog: what the team committed to. Items wait here until someone takes one."],
      links: [{ label: "The board", href: board }],
    },
    dev: {
      steps: ["Take the next story in order: assign yourself. Hold one story at a time."],
      links: [{ label: "Issues assigned to you", href: withQuery(`${gh(t)}/issues`, { q: "is:open assignee:@me" }) }],
      commands: [{ label: "Take a story (PowerShell)", code: `gh issue edit ISSUE_NUMBER --repo ${R} --add-assignee "@me"` }],
    },
    branch: {
      steps: ["Create the story branch from the latest master, linked to the issue.", "One sub-issue, one branch, one pull request."],
      commands: [
        {
          label: "A linked branch, checked out (PowerShell, in your clone)",
          code: `git switch master\ngit pull\ngh issue develop ISSUE_NUMBER --base master --name story/ISSUE_NUMBER-short-name --checkout`,
        },
      ],
      verify: [{ label: "You are on it", code: "git branch --show-current" }],
    },
    inprog: {
      steps: ["Move the card to In Progress when the branch exists."],
      links: [{ label: "The board", href: board }],
    },
    review1: {
      caution: "A person's step. The agent proposes; the developer approves, corrects or stops it.",
      steps: [
        "Ask the agent for a plan before any edit (plan mode in Claude Code).",
        "Check the files it will touch against the story's size and the acceptance checklist.",
        "A plan bigger than the story goes back to the team, not ahead.",
      ],
    },
    agent: {
      steps: [
        "Give the agent the brief: the story, its checklist, the files that matter, how to run the tests, what not to change.",
        "It works the approved plan on the story branch and runs the tests itself.",
      ],
      links: [{ label: "Open stories assigned to you", href: withQuery(`${gh(t)}/issues`, { q: "is:open assignee:@me" }) }],
      commands: [{ label: "Start the agent in your clone (PowerShell)", code: `cd ${t.repo}\nclaude` }],
      agent: true,
      agentSteps: [
        "Read issue #ISSUE_NUMBER, its parent epic, ROADMAP.md and CLAUDE.md.",
        "Propose a plan: the files you will change, how, and the test that will fail first. Then stop and wait for approval.",
        "Once approved, work on the current story branch only: write the failing test, make it pass, run the full test suite and the build.",
        "Report what you changed and why, with the test output. Do not commit; I read the diff first.",
      ],
    },
    commits: {
      steps: ["Read the agent's diff before committing.", "Small commits whose messages name the story."],
      commands: [{ label: "Review, then commit (PowerShell)", code: 'git diff\ngit add -p\ngit commit -m "#ISSUE_NUMBER what changed"' }],
    },
    pr: {
      steps: ["Push and open a draft pull request into master early, linked so merging closes the issue.", "Mark it ready when the checklist is met."],
      links: [
        {
          label: "Open the draft (pre-filled)",
          href: withQuery(`${gh(t)}/compare/master...story/ISSUE_NUMBER-short-name`, {
            quick_pull: "1",
            title: "STORY TITLE",
            body: "Closes #ISSUE_NUMBER",
          }),
        },
      ],
      commands: [
        { label: "Draft, then ready (PowerShell)", code: 'git push -u origin HEAD\ngh pr create --draft --base master --fill --body "Closes #ISSUE_NUMBER"\ngh pr ready' },
      ],
      agent: true,
    },
    rabbit: {
      steps: ["Read every AI comment.", "Fix it, or answer it with a reason; a reviewer will ask about one left unanswered."],
      links: [{ label: "Open pull requests", href: `${gh(t)}/pulls` }],
      commands: [{ label: "Comments on a pull request (PowerShell)", code: `gh pr view PR_NUMBER --repo ${R} --comments` }],
    },
    feedback: {
      steps: ["The card waits here once the PR is ready for review.", "Team rule: review within 48 hours of it leaving draft."],
      links: [
        { label: "The board", href: board },
        { label: "Awaiting your review", href: withQuery(`${gh(t)}/pulls`, { q: "is:open review-requested:@me" }) },
      ],
    },
    gate: {
      steps: ["The required checks run on every push: build, tests, secret scan.", "A red check goes back to the agent with its log."],
      links: [{ label: "Actions runs", href: `${gh(t)}/actions` }],
      commands: [{ label: "Watch the checks (PowerShell)", code: `gh pr checks PR_NUMBER --repo ${R} --watch` }],
    },
    review: {
      caution: "A person who is not the author.",
      steps: ["Check the change against the acceptance checklist, box by box.", "Approve, or request changes with what and why."],
      commands: [
        {
          label: "Review it (PowerShell)",
          code: [
            `gh pr checkout PR_NUMBER --repo ${R}`,
            `gh pr diff PR_NUMBER --repo ${R}`,
            `gh pr review PR_NUMBER --repo ${R} --approve`,
            `gh pr review PR_NUMBER --repo ${R} --request-changes --body "What and why"`,
          ].join("\n"),
        },
      ],
    },
    devsite: {
      caution: "A person merges. An agent never merges its own work.",
      steps: ["Merge the approved, green pull request into master and delete the branch."],
      links: [{ label: "Pull requests", href: `${gh(t)}/pulls` }],
      commands: [{ label: "Merge (PowerShell)", code: `gh pr merge PR_NUMBER --repo ${R} --squash --delete-branch` }],
    },
    done: {
      steps: ["Merging the linked pull request closes the issue and moves the card to Done."],
      links: [{ label: "The board", href: board }],
      verify: [{ label: "The issue closed", code: `gh issue view ISSUE_NUMBER --repo ${R} --json state,closedAt` }],
    },
    demo: {
      steps: ["Demonstrate the tagged release; accept it or send work back to the Backlog."],
      links: [{ label: "Releases", href: `${gh(t)}/releases` }],
    },
    release: {
      steps: ["At sprint end, tag master and publish the release; the deploy follows."],
      links: [{ label: "New release (pre-filled)", href: withQuery(`${gh(t)}/releases/new`, { tag: "v0.SPRINT.0", target: "master" }) }],
      commands: [
        { label: "Tag and release (PowerShell)", code: `gh release create v0.SPRINT.0 --repo ${R} --target master --generate-notes` },
      ],
      verify: [{ label: "Latest release", code: `gh release view --repo ${R}` }],
    },
    retro: {
      steps: ["What helped, what hurt, and how the agents were briefed and checked.", "Agree a few changes, each small enough to be an issue."],
      links: [{ label: "Closed this sprint", href: withQuery(`${gh(t)}/issues`, { q: "is:issue is:closed" }) }],
    },
    actions: {
      steps: ["Each agreed change becomes a retro-action issue in the Backlog."],
      links: [{ label: "New retro action (pre-filled)", href: withQuery(`${gh(t)}/issues/new`, { title: "Retro action: WHAT", body: "From the Sprint SPRINT retrospective." }) }],
      commands: [
        { label: "A retro action (PowerShell)", code: `gh issue create --repo ${R} --title "Retro action: WHAT" --body "From the Sprint SPRINT retrospective."` },
      ],
      agent: true,
    },
  };
};

/** Every Sprint 0 check, in diagram order, for the Verify report box. */
export function allSetupChecks(t: FlowTarget): ActionCode[] {
  const a = SETUP_ACTIONS(t);
  return (Object.keys(a) as SetupNodeId[]).flatMap((k) => a[k]?.verify ?? []);
}

/** The body of a pre-filled "Set up ORG" issue: one checkbox per Sprint 0 box. */
export function setupIssueUrl(t: FlowTarget, nodes: { id: string; title: string; sub: string }[]) {
  const lines = nodes.map((n) => `- [ ] **${n.title}**: ${n.sub}`);
  const body = [
    `Sprint 0 for ${t.org}, following ${SITE}#/setup`,
    "",
    "Click a box on that diagram for its steps, links and commands.",
    "",
    ...lines,
  ].join("\n");
  return withQuery(`${gh(t)}/issues/new`, { title: `Set up ${t.org}`, body });
}
