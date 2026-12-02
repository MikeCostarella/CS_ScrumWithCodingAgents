import { useRef, useState } from "react";
import "./ScrumAgentFlow.css";

/**
 * Scrum with coding agents, one sprint on one diagram.
 *
 * Four swimlanes (people, coding agents, repository, Scrum board) read left to
 * right, under two bands that line the Scrum events up with the agentic loop.
 * Every box, arrow and band carries a hover/focus note. Red dashed arrows are
 * return paths: work that goes back for another pass.
 *
 * Self-contained on purpose so it can be copied into other course sites:
 * this file plus ScrumAgentFlow.css, no other imports. Course-specific links
 * come in through the `links` prop; a box without a link is just a box.
 */

export type FlowNodeId =
  | "po" | "roadmap" | "backlog" | "plan" | "sprint" | "dev" | "branch" | "inprog"
  | "review1" | "agent" | "commits" | "pr" | "rabbit" | "feedback" | "gate"
  | "review" | "devsite" | "done" | "demo" | "release" | "retro" | "actions";

type Lane = "people" | "agent" | "code" | "board";
export interface FlowNode { id: FlowNodeId; col: number; lane: Lane; title: string; sub: string; note: string }
interface Band { from: number; to: number; label: string; note: string }
interface Edge { d: string; title: string; note: string; ret?: boolean; label?: [number, number, string] }

const GX = 150, STEP = 152, W = 136, H = 60, VBW = 1520, VBH = 580;
const LANE_H = 100, LANE0 = 126;
const LANES: [Lane, string, string][] = [
  ["people", "People", "Roles and checkpoints"],
  ["agent", "Coding agents", "Do the work, review code"],
  ["code", "Repository", "Branches, PRs, checks"],
  ["board", "Scrum board", "Status of every issue"],
];
const colX = (c: number) => GX + c * STEP;
const laneTop = (l: Lane) => LANE0 + LANES.findIndex((x) => x[0] === l) * LANE_H;
const gapX = (c: number) => colX(c) + W + (STEP - W) / 2;

const STAGES = ["Plan", "Commit", "Assign", "Build", "Propose", "Gate", "Review", "Release", "Inspect"];

const EVENTS: Band[] = [
  { from: 0, to: 0, label: "Refinement", note: "Backlog refinement: the Product Owner and the team keep the top of the backlog ready. Each story has a branch name, a size, labels and an acceptance checklist that opens with a failing test, which is exactly what an agent needs to start." },
  { from: 1, to: 1, label: "Sprint Planning", note: "The team picks the sprint goal, pulls sub-issues into the Sprint column and sizes them. Sizing is the budget: a small story that turns into forty files is a plan that failed, whoever is executing it." },
  { from: 2, to: 6, label: "Daily Scrum: the board is the truth", note: "Every working day, 15 minutes, blockers only. An agent never attends standup, so the board has to say where every story is; the developer who owns an issue reports for the agent working on it." },
  { from: 7, to: 7, label: "Sprint Review", note: "The Product Owner and stakeholders see the tagged release demonstrated: the last layer of Validate." },
  { from: 8, to: 8, label: "Retrospective", note: "The team inspects how it worked, including how the agents were briefed and checked, and agrees on a few changes." },
];

const LOOP: Band[] = [
  { from: 0, to: 2, label: "Understand", note: "The agent's first step is reading the repository: the epic and the sub-issue, the roadmap for the why, the docs for how, and a conventions file (CLAUDE.md or AGENTS.md) if the repo has one. A ticket an agent cannot understand is one a teammate could not either." },
  { from: 3, to: 4, label: "Plan → Execute", note: "The agent proposes a plan before it edits (plan mode in Claude Code), the developer approves it, then it executes on the branch: small commits, a draft pull request early." },
  { from: 5, to: 5, label: "Test", note: "The gate. An agent with the tests to run closes its own feedback loop; without them it can only ask \"does this look right?\"" },
  { from: 6, to: 7, label: "Validate", note: "Tests passing is not the same as doing what was asked. Review checks the result against the acceptance checklist, box by box; the Sprint Review validates the whole sprint." },
];

export const NODES: FlowNode[] = [
  { id: "po", col: 0, lane: "people", title: "Product Owner", sub: "Owns order and goal", note: "Owns the product goal and decides the order of the backlog. Changing the order of the roadmap's themes is a Product Owner decision, made by pull request." },
  { id: "roadmap", col: 0, lane: "code", title: "ROADMAP.md", sub: "Themes as epics", note: "The roadmap lives in the repository. Each theme is an epic issue; its backlog items are the epic's sub-issues. Dates live on the board's Roadmap view." },
  { id: "backlog", col: 0, lane: "board", title: "Backlog", sub: "Epics, sub-issues", note: "Every new issue lands here automatically. The ones near the top are refined: small, ordered, with an acceptance checklist." },
  { id: "plan", col: 1, lane: "people", title: "Sprint team", sub: "Commits to a goal", note: "Sprint teams work different sub-issues of the same epics. The Scrum Master runs the events and orchestrates: keeps the board honest and moves blockers, but does not write the code, the same job an orchestrating agent does over its subagents." },
  { id: "sprint", col: 1, lane: "board", title: "Sprint", sub: "This sprint's work", note: "The sprint backlog: what the team committed to, with the Iteration and Sprint Team fields set. Items wait here until someone takes one." },
  { id: "dev", col: 2, lane: "people", title: "Developer", sub: "Owns the issue", note: "Self-assigns the next story and stays accountable for it, whoever does the typing. Writes the brief, reviews the agent's plan and diff, and opens the pull request." },
  { id: "branch", col: 2, lane: "code", title: "Story branch", sub: "One per sub-issue", note: "Branched from the latest master, named in the story. One sub-issue, one branch, one pull request: an agent that touches three unrelated areas in one branch is the same smell as a developer who did." },
  { id: "inprog", col: 2, lane: "board", title: "In Progress", sub: "Assignee set", note: "The card moves here when work starts. With a draft PR open, the board and the PR together show what is happening while it happens." },
  { id: "review1", col: 3, lane: "people", title: "Plan review", sub: "Before any edit", note: "The developer reads the agent's plan and approves, corrects or stops it. Agentic coding fails loudly and expensively when nobody reviews the plan. For a change to a shared contract, the architect signs off first." },
  { id: "agent", col: 3, lane: "agent", title: "Coding agent", sub: "Edit, run tests", note: "Works the approved plan in the developer's checkout: edits files, runs the build and the tests, reads its own errors, and reports what it changed and why. Execute is the step to trust least on its own; everything after it checks it." },
  { id: "commits", col: 3, lane: "code", title: "Commits", sub: "Small, name the story", note: "Small, reviewable commits whose messages name the story. The developer reads the agent's diff before committing; nothing is pushed unread." },
  { id: "pr", col: 4, lane: "code", title: "Draft PR", sub: "Into master, early", note: "A draft pull request into master from the first push, linked to the issue so merging closes it. It becomes ready for review when the acceptance checklist is met." },
  { id: "rabbit", col: 4, lane: "agent", title: "AI reviewer", sub: "e.g. CodeRabbit", note: "A non-author reviewer by construction: a summary and line comments on every pull request, with the repository's own rules. Advisory, but a reviewer will ask why an unanswered comment was ignored." },
  { id: "feedback", col: 4, lane: "board", title: "Feedback", sub: "Waiting on review", note: "The card waits here once the PR is ready for review. A good team rule: review a teammate's PR within 48 hours of it leaving draft." },
  { id: "gate", col: 5, lane: "code", title: "Build gate", sub: "Build · test · scan", note: "Required checks on a clean machine: build, run the tests, and scan for secrets. The Merge button stays off until all of them are green." },
  { id: "review", col: 6, lane: "people", title: "Reviewer", sub: "Not the author", note: "A teammate validates the change against the acceptance checklist, reads the AI comments and the test results, then approves or requests changes. The reviewer is never the author: the one who wrote it cannot see what it assumed." },
  { id: "devsite", col: 6, lane: "code", title: "master", sub: "Merged, protected", note: "An approved, green pull request is merged by a person into master. The ruleset allows nothing else: no direct pushes, no force pushes, required checks green." },
  { id: "done", col: 6, lane: "board", title: "Done", sub: "Merged, checked", note: "Merged through a green, reviewed pull request with every box on its acceptance checklist ticked: the Definition of Done." },
  { id: "demo", col: 7, lane: "people", title: "Stakeholders", sub: "Accept the release", note: "At the Sprint Review the Product Owner and stakeholders see the release demonstrated and accept it, or send work back to the backlog." },
  { id: "release", col: 7, lane: "code", title: "Release", sub: "Tag and deploy", note: "At sprint end master is tagged and published, so every team demos the same build." },
  { id: "retro", col: 8, lane: "people", title: "Retrospective", sub: "Inspect and adapt", note: "The team reviews the sprint: what helped, what hurt, and how the agents were briefed and checked." },
  { id: "actions", col: 8, lane: "board", title: "Retro actions", sub: "Become issues", note: "Agreed improvements become retro-action issues on the same board, so they are planned and tracked like any other work. A missing conventions file is a typical one." },
];

const BY_ID = Object.fromEntries(NODES.map((n) => [n.id, n])) as Record<FlowNodeId, FlowNode>;
const box = (id: FlowNodeId) => {
  const n = BY_ID[id], x = colX(n.col), y = laneTop(n.lane) + (LANE_H - H) / 2;
  return { l: x, r: x + W, t: y, b: y + H, cx: x + W / 2, cy: y + H / 2 };
};
const elbow = (x1: number, y1: number, x2: number, y2: number) => {
  const m = (x1 + x2) / 2;
  return y1 === y2 ? `M${x1} ${y1}L${x2} ${y2}` : `M${x1} ${y1}L${m} ${y1}L${m} ${y2}L${x2} ${y2}`;
};
const right = (a: FlowNodeId, b: FlowNodeId) => elbow(box(a).r, box(a).cy, box(b).l - 3, box(b).cy);
const down = (a: FlowNodeId, b: FlowNodeId, dx = 0) => `M${box(a).cx + dx} ${box(a).b}L${box(a).cx + dx} ${box(b).t - 3}`;
const up = (a: FlowNodeId, b: FlowNodeId, dx = 0) => `M${box(a).cx + dx} ${box(a).t}L${box(a).cx + dx} ${box(b).b + 3}`;

function edges(): Edge[] {
  const B = Object.fromEntries(NODES.map((n) => [n.id, box(n.id)])) as Record<FlowNodeId, ReturnType<typeof box>>;
  const ret = laneTop("code") - 10, bot = VBH - 22;
  return [
    { d: down("po", "roadmap"), title: "Writes the themes", note: "The Product Owner edits ROADMAP.md by pull request; each theme becomes an epic issue." },
    { d: down("roadmap", "backlog"), title: "Epics and sub-issues", note: "Backlog items are created as sub-issues of each epic and added to the board automatically." },
    { d: right("backlog", "sprint"), title: "Pulled at planning", note: "The team drags the sub-issues it commits to from Backlog to Sprint." },
    { d: down("plan", "sprint"), title: "Sets the sprint", note: "Iteration and Sprint Team fields are set on each item the team commits to." },
    { d: right("plan", "dev"), title: "Someone takes a story", note: "A developer self-assigns the next story in order; nobody holds two at once." },
    { d: right("sprint", "inprog"), title: "Work starts", note: "The card moves to In Progress when the developer assigns it and creates the branch." },
    { d: down("dev", "branch", -34), title: "Branch from master", note: "The developer creates the story branch from the latest master before the agent touches anything." },
    { d: `M${B.dev.r} ${B.dev.cy + 16}L${gapX(2)} ${B.dev.cy + 16}L${gapX(2)} ${B.agent.cy}L${B.agent.l - 3} ${B.agent.cy}`, title: "The brief", note: "The story and its acceptance checklist (opening with a failing test), the files that matter, how to run the tests, and what not to change." },
    { d: up("agent", "review1", -26), title: "Proposes a plan", note: "Before editing, the agent shows which files it will change and how, and how it will know it is done." },
    { d: down("review1", "agent", 26), title: "Approved", note: "Only an approved plan is executed. A plan that has grown past the story's size goes back to the team, not ahead." },
    { d: right("branch", "commits"), title: "Work on the branch", note: "Every change lands on the story branch, never directly on master." },
    { d: down("agent", "commits"), title: "Proposed changes", note: "The agent's edits and test results, which the developer reads before committing." },
    { d: right("commits", "pr"), title: "Push, open a draft", note: "The branch is pushed and a draft pull request opened into master, linked to the issue." },
    { d: up("pr", "rabbit", 56), title: "Triggers AI review", note: "Marking the pull request ready for review starts the AI review." },
    { d: right("pr", "gate"), title: "Triggers the checks", note: "Every push reruns the required checks." },
    { d: right("inprog", "feedback"), title: "Ready for review", note: "The card moves to Feedback when the pull request leaves draft." },
    { d: `M${B.rabbit.r} ${B.rabbit.cy}L${B.review.l + 22} ${B.rabbit.cy}L${B.review.l + 22} ${B.review.b + 3}`, title: "AI comments to answer", note: "The reviewer checks that each AI comment was fixed or answered with a reason." },
    { d: `M${B.gate.r} ${B.gate.t + 14}L${gapX(5)} ${B.gate.t + 14}L${gapX(5)} ${B.review.cy}L${B.review.l - 3} ${B.review.cy}`, title: "Green checks", note: "Reviewers start once the gate is green; a red gate goes back to the agent first." },
    { d: right("gate", "devsite"), title: "Merge allowed", note: "The ruleset enables the Merge button only when the required checks pass." },
    { d: down("review", "devsite", 30), title: "Approve and merge", note: "A person merges the approved, green pull request into master. An agent never merges its own work." },
    { d: right("feedback", "done"), title: "Closes the issue", note: "Merging the linked pull request closes the issue and moves its card to Done." },
    { d: right("devsite", "release"), title: "Released at sprint end", note: "The sprint's merged work is tagged and deployed together." },
    { d: up("release", "demo"), title: "Tagged release", note: "The deployed, tagged build is what the Sprint Review demonstrates." },
    { d: right("demo", "retro"), title: "Then the retro", note: "After the review the team turns to how it worked." },
    { d: down("retro", "actions"), title: "Promote actions", note: "Each agreed change becomes a retro-action issue." },
    // Return paths.
    { ret: true, d: `M${B.gate.cx - 30} ${B.gate.t}L${B.gate.cx - 30} ${ret}L${B.agent.cx + 30} ${ret}L${B.agent.cx + 30} ${B.agent.b + 3}`, title: "Red check or AI comment", note: "The developer hands the failure log or the comment back to the agent, which fixes it on the same branch; the push reruns the gate.", label: [(B.agent.cx + 30 + B.pr.cx + 56) / 2, ret + 15, "red check: fix it"] },
    { ret: true, d: `M${B.review.cx} ${B.review.t}L${B.review.cx} ${laneTop("people") + 8}L${B.dev.cx} ${laneTop("people") + 8}L${B.dev.cx} ${B.dev.t - 3}`, title: "Changes requested", note: "The reviewer's comments go back to the developer, who decides what to change and re-briefs the agent.", label: [(B.review.cx + B.dev.cx) / 2 + 60, laneTop("people") + 3, "changes requested"] },
    { ret: true, d: `M${B.actions.cx} ${B.actions.b}L${B.actions.cx} ${bot}L${B.backlog.cx} ${bot}L${B.backlog.cx} ${B.backlog.b + 3}`, title: "Into the next sprint", note: "Retro actions and anything the stakeholders sent back go to the Backlog, ordered by the Product Owner for the next Sprint Planning.", label: [(B.actions.cx + B.backlog.cx) / 2, bot - 6, "retro actions and returned work go back to the Backlog for the next sprint"] },
  ];
}
const EDGES = edges();

interface Tip { title: string; note: string; x: number; y: number; link: boolean }

export default function ScrumAgentFlow({
  links = {},
  onSelect,
}: {
  links?: Partial<Record<FlowNodeId, string>>;
  /** When set, clicking a box (or Enter on it) calls this instead of following a link. */
  onSelect?: (id: FlowNodeId) => void;
}) {
  const [tip, setTip] = useState<Tip | null>(null);
  const wrap = useRef<HTMLDivElement>(null);

  const showAt = (title: string, note: string, x: number, y: number, link = false) => setTip({ title, note, x, y, link });
  const hover = (title: string, note: string, link = false) => ({
    onPointerMove: (e: React.PointerEvent) => showAt(title, note, e.clientX, e.clientY, link),
    onFocus: (e: React.FocusEvent<SVGElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      showAt(title, note, r.left, r.bottom - 10, link);
    },
    onBlur: () => setTip(null),
    tabIndex: 0,
  });

  const band = (b: Band, y: number, cls: string) => {
    const x = colX(b.from) - 6, w = colX(b.to) + W + 6 - x;
    return (
      <g key={cls + b.label} className={"saf-band " + cls} {...hover(b.label, b.note)}>
        <rect x={x} y={y} width={w} height={28} rx={14} />
        <text x={x + w / 2} y={y + 19} textAnchor="middle">{b.label}</text>
      </g>
    );
  };

  const hasLinks = Object.keys(links).length > 0;
  let tipStyle: React.CSSProperties | undefined;
  if (tip) {
    const left = Math.max(8, Math.min(tip.x + 14, window.innerWidth - 330));
    const top = tip.y + 220 > window.innerHeight ? tip.y - 12 : tip.y + 18;
    tipStyle = { left, top, transform: tip.y + 220 > window.innerHeight ? "translateY(-100%)" : undefined };
  }

  return (
    <div className="saf" ref={wrap}>
      <div className="saf-scroll" onPointerLeave={() => setTip(null)}>
        <svg
          className="saf-svg"
          viewBox={`0 0 ${VBW} ${VBH}`}
          role="img"
          aria-label="Swimlane diagram of one Scrum sprint on GitHub with coding agents: backlog, sprint planning, a developer briefing a coding agent, plan review, pull request, build gate, AI and human review, merge to master, tagged release, sprint review and retrospective, with return paths for failed checks, requested changes and retrospective actions."
        >
          <defs>
            <marker id="saf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>

          {LANES.map(([id, label, sub], i) => (
            <g key={id}>
              <rect className={"saf-lane" + (i % 2 ? " alt" : "")} x={0} y={laneTop(id)} width={VBW} height={LANE_H} />
              <text className="saf-lane-label" x={14} y={laneTop(id) + 44}>{label}</text>
              <text className="saf-lane-sub" x={14} y={laneTop(id) + 62}>{sub}</text>
            </g>
          ))}
          {STAGES.map((s, i) => (
            <text key={s} className="saf-stage" x={colX(i) + W / 2} y={22} textAnchor="middle">{s}</text>
          ))}
          <text className="saf-lane-label" x={14} y={59}>Scrum events</text>
          <text className="saf-lane-label" x={14} y={97}>Agentic loop</text>
          {EVENTS.map((b) => band(b, 40, "event"))}
          {LOOP.map((b) => band(b, 78, "loop"))}

          {EDGES.map((e, i) => (
            <g key={i} className="saf-edge" {...hover(e.title, e.note)}>
              <path className={"saf-line" + (e.ret ? " ret" : "")} d={e.d} markerEnd="url(#saf-arr)" />
              <path className="saf-hit" d={e.d} />
            </g>
          ))}
          {EDGES.filter((e) => e.label).map((e, i) => (
            <text key={"l" + i} className="saf-note" x={e.label![0]} y={e.label![1]} textAnchor="middle">{e.label![2]}</text>
          ))}

          {NODES.map((n) => {
            const b = box(n.id), url = links[n.id];
            const g = (
              <g
                className={"saf-node " + n.lane + (onSelect ? " pick" : "")}
                {...hover(n.title, n.note, !!url || !!onSelect)}
                {...(onSelect
                  ? {
                      role: "button",
                      "aria-label": `${n.title}: details and actions`,
                      onClick: () => onSelect(n.id),
                      onKeyDown: (e: React.KeyboardEvent) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSelect(n.id);
                        }
                      },
                    }
                  : {})}
              >
                <rect x={b.l} y={b.t} width={W} height={H} rx={n.lane === "board" ? 14 : 4} />
                <text className="t" x={b.cx} y={b.t + 25} textAnchor="middle">{n.title}</text>
                <text className="s" x={b.cx} y={b.t + 44} textAnchor="middle">{n.sub}</text>
              </g>
            );
            return url && !onSelect ? <a key={n.id} href={url} target="_blank" rel="noreferrer">{g}</a> : <g key={n.id}>{g}</g>;
          })}
        </svg>
      </div>

      <p className="saf-hint">
        Hover over (or tab to) any box, band or arrow for what happens there. Where the window is
        narrow, scroll the diagram sideways to see the whole sprint.
        {onSelect
          ? " Click a box for its details and the GitHub actions that do it."
          : hasLinks && " Boxes with a link open the real file, board or repository."}
      </p>
      <div className="saf-legend">
        <span><i className="sw" />A person or a Scrum role</span>
        <span><i className="sw agent" />A coding agent or AI reviewer</span>
        <span><i className="sw code" />Something in the repository</span>
        <span><i className="sw board" />A column on the Scrum board</span>
        <span><i className="sw ret" />A return path: back for another pass</span>
      </div>

      {tip && (
        <div className="saf-tip" role="tooltip" style={tipStyle}>
          <b>{tip.title}</b>
          {tip.note}
          {tip.link && <em>{onSelect ? "Click for details and GitHub actions." : "Click to open."}</em>}
        </div>
      )}
    </div>
  );
}
