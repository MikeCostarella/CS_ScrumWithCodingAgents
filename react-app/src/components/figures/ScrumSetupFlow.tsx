import { useRef, useState } from "react";
import "./ScrumAgentFlow.css";

/**
 * Sprint 0: setting up a new development group and its project on GitHub,
 * from nothing, on one diagram.
 *
 * The companion to ScrumAgentFlow. Same four swimlanes and the same styles
 * (ScrumAgentFlow.css), read left to right: create the organization, give
 * the Scrum roles their teams, create the product repo from its template,
 * protect master, build the board, install the apps, verify, then invite the
 * members and prove the gate. Its last box, the Backlog, is where the sprint
 * diagram starts. Red dashed arrows are return paths.
 *
 * Self-contained like ScrumAgentFlow: this file plus ScrumAgentFlow.css.
 * Course-specific links come in through the `links` prop.
 */

export type SetupNodeId =
  | "owner" | "org" | "roles" | "teams" | "repo" | "conventions" | "rules"
  | "board" | "fields" | "rabbit" | "verify" | "members" | "agents" | "firstpr" | "backlog";

type Lane = "people" | "agent" | "code" | "board";
export interface FlowNode { id: SetupNodeId; col: number; lane: Lane; title: string; sub: string; note: string }
interface Band { from: number; to: number; label: string; note: string }
interface Edge { d: string; title: string; note: string; ret?: boolean; label?: [number, number, string] }

const GX = 150, STEP = 152, W = 136, H = 60, VBW = 1520, VBH = 580;
const LANE_H = 100, LANE0 = 126;
const LANES: [Lane, string, string][] = [
  ["people", "People", "Owners, roles, members"],
  ["agent", "Coding agents", "Apps and agents set up"],
  ["code", "GitHub org", "Org, teams, repo, rules"],
  ["board", "Scrum board", "The project and its fields"],
];
const colX = (c: number) => GX + c * STEP;
const laneTop = (l: Lane) => LANE0 + LANES.findIndex((x) => x[0] === l) * LANE_H;
const gapX = (c: number) => colX(c) + W + (STEP - W) / 2;

const STAGES = ["Create", "Roles", "Repo", "Protect", "Board", "Fields", "Apps", "Verify", "Invite"];

const HOW: Band[] = [
  { from: 0, to: 0, label: "Browser", note: "Creating an organization is a browser step: GitHub's API cannot create one from a personal account. Choose the plan here too." },
  { from: 1, to: 4, label: "Setup kit script: gh and the API", note: "Everything the API can do is a script in the course's setup kit: the teams, the repo from its template, the rulesets imported as JSON, and the project itself. Read it first, run it in dry-run mode, then for real." },
  { from: 5, to: 6, label: "Browser checklist", note: "The steps GitHub only offers in a browser: the board's fields and views, its auto-add workflow, and the app installs, which an organization owner has to approve." },
  { from: 7, to: 8, label: "Script: verify, invite", note: "The script's verify step checks every earlier step, then the invitations go out from the same kit. Accepting one is each member's own browser step." },
];
const CHECK: Band[] = [
  { from: 0, to: 7, label: "Verify form: every step can be checked, so an existing org runs this half only", note: "Every step has two forms, do it and verify it. On an organization that already exists, run only the verify form, and give anything new for the course its own names so it cannot collide with another group's board, team or repo." },
  { from: 8, to: 8, label: "Prove the gate", note: "Setup is not done when the script says so. It is done when a direct push to master has been refused and every member has merged a first pull request through the gate." },
];

export const NODES: FlowNode[] = [
  { id: "owner", col: 0, lane: "people", title: "Org owner", sub: "Instructor or lead", note: "Whoever starts the group, an instructor for a class or a lead for a team, is an owner of the organization. Keep owners to two or three; everyone else gets access through a team." },
  { id: "org", col: 0, lane: "code", title: "Organization", sub: "One per class or team", note: "One organization per class or team holds the people, the product repo, the board and the record of every sprint, and is archived at the end without touching the next group. Public or private matters: rulesets on a private repo need a paid plan, which teachers can get free through GitHub Education." },
  { id: "roles", col: 1, lane: "people", title: "Scrum roles", sub: "Who plays which", note: "Decide who is the Product Owner, the Scrum Master, the developers and, if the class has them, the sprint teams. Roles are about decisions, not permissions; the teams turn them into permissions." },
  { id: "teams", col: 1, lane: "code", title: "Teams", sub: "One per role", note: "A GitHub team per role and per sprint team. Repository access comes from the team, never from adding people one by one, so a member who changes roles changes teams and nothing else." },
  { id: "repo", col: 2, lane: "code", title: "Product repo", sub: "From the template", note: "Created from the course template, so day one already has the code, the tests, the build workflow, ROADMAP.md, the issue templates and CONTRIBUTORS.md. Teams get their access level here." },
  { id: "conventions", col: 2, lane: "agent", title: "CLAUDE.md", sub: "Conventions file", note: "Arrives with the template: how to install, build and test, the branch and commit rules, and what not to touch. It is the first thing every coding agent reads, and the first thing a new teammate should read too." },
  { id: "rules", col: 3, lane: "code", title: "Rulesets", sub: "master protected", note: "Imported as JSON so every group gets the same protection: no direct pushes or force pushes to master, a pull request with one approval, and the build gate's checks required. The gate's workflow came with the template; the ruleset is what makes it a gate." },
  { id: "board", col: 4, lane: "board", title: "Scrum board", sub: "Status columns", note: "An organization project linked to the repo, with the Status columns the sprint diagram uses: Backlog, Sprint, In Progress, Feedback, Done." },
  { id: "fields", col: 5, lane: "board", title: "Fields and views", sub: "Iteration, Sprint Team", note: "Add the Iteration and Sprint Team fields, the board, table and Roadmap views, and turn on the auto-add workflow so every new issue in the repo lands in Backlog by itself." },
  { id: "rabbit", col: 6, lane: "agent", title: "AI reviewer", sub: "App installed", note: "Install the AI reviewer app (CodeRabbit, for example) on the product repo, with the repository's own review rules. An owner approves the install and the permissions it asks for." },
  { id: "verify", col: 7, lane: "code", title: "Verify report", sub: "Every line passes", note: "The setup kit's verify step checks the org, the teams and their access, the repo, the rulesets, the board and its fields, and the apps. Setup moves on only when every line passes." },
  { id: "members", col: 8, lane: "people", title: "Members", sub: "Invited to a team", note: "Each member is invited into the team for their role and accepts. Nobody is added straight to the repository." },
  { id: "agents", col: 8, lane: "agent", title: "Coding agents", sub: "Each member's own", note: "Each member sets up their coding agent in their own checkout, where it reads the conventions file. Agents work with the member's access and never get rights of their own to merge or to change the rules." },
  { id: "firstpr", col: 8, lane: "code", title: "First PRs", sub: "One per member", note: "A non-admin member tries to push straight to master and is refused. Then each member adds their name to CONTRIBUTORS.md in a pull request and merges it through the gate after one review." },
  { id: "backlog", col: 8, lane: "board", title: "Backlog", sub: "Ready for Sprint 1", note: "The Product Owner writes the roadmap's themes as epics and their first sub-issues land here. From this box on, the sprint diagram takes over." },
];

const BY_ID = Object.fromEntries(NODES.map((n) => [n.id, n])) as Record<SetupNodeId, FlowNode>;
const box = (id: SetupNodeId) => {
  const n = BY_ID[id], x = colX(n.col), y = laneTop(n.lane) + (LANE_H - H) / 2;
  return { l: x, r: x + W, t: y, b: y + H, cx: x + W / 2, cy: y + H / 2 };
};
const elbow = (x1: number, y1: number, x2: number, y2: number) => {
  const m = (x1 + x2) / 2;
  return y1 === y2 ? `M${x1} ${y1}L${x2} ${y2}` : `M${x1} ${y1}L${m} ${y1}L${m} ${y2}L${x2} ${y2}`;
};
const right = (a: SetupNodeId, b: SetupNodeId) => elbow(box(a).r, box(a).cy, box(b).l - 3, box(b).cy);
const down = (a: SetupNodeId, b: SetupNodeId, dx = 0) => `M${box(a).cx + dx} ${box(a).b}L${box(a).cx + dx} ${box(b).t - 3}`;
const up = (a: SetupNodeId, b: SetupNodeId, dx = 0) => `M${box(a).cx + dx} ${box(a).t}L${box(a).cx + dx} ${box(b).b + 3}`;
// Crosses lanes through the gap after column c, so it never cuts through a box.
const via = (a: SetupNodeId, b: SetupNodeId, c: number) =>
  `M${box(a).r} ${box(a).cy}L${gapX(c)} ${box(a).cy}L${gapX(c)} ${box(b).cy}L${box(b).l - 3} ${box(b).cy}`;

function edges(): Edge[] {
  const B = Object.fromEntries(NODES.map((n) => [n.id, box(n.id)])) as Record<SetupNodeId, ReturnType<typeof box>>;
  const ret = laneTop("code") - 10, bot = VBH - 22;
  return [
    { d: down("owner", "org"), title: "Creates the org", note: "In the browser: name it for the class or team and term, and choose the plan." },
    { d: right("owner", "roles"), title: "Assigns the roles", note: "The owner and the group agree who plays each Scrum role before any permission is set." },
    { d: right("org", "teams"), title: "Add the teams", note: "The setup kit creates one team per role and per sprint team." },
    { d: down("roles", "teams"), title: "Each role is a team", note: "Membership in a team is how a role becomes a permission." },
    { d: right("teams", "repo"), title: "Access by team", note: "The repo is created from the template and each team gets its access level: maintain for the Scrum Master, write for developers." },
    { d: up("repo", "conventions"), title: "Ships with it", note: "The conventions file comes with the template, ready for the first agent and the first new teammate." },
    { d: right("repo", "rules"), title: "Import the rulesets", note: "The setup kit imports the rulesets as JSON and points the required checks at the build workflow." },
    { d: via("rules", "board", 3), title: "Then the board", note: "The setup kit creates the organization project and links it to the repo." },
    { d: right("board", "fields"), title: "Fields and views", note: "Browser checklist: fields, views and the auto-add workflow." },
    { d: via("fields", "rabbit", 5), title: "Install the apps", note: "Browser checklist: the AI reviewer app, approved by an owner." },
    { d: via("rabbit", "verify", 6), title: "Run the verify step", note: "Every earlier step is checked before anyone is invited." },
    { d: via("verify", "members", 7), title: "Passes: invite", note: "Invitations go out only to an organization that passes its verify report." },
    { d: down("members", "agents"), title: "Set up their agents", note: "Each member installs and signs in to their coding agent in their own checkout of the repo." },
    { d: down("agents", "firstpr"), title: "First pull requests", note: "With or without their agent, each member opens a first pull request and merges it through the gate." },
    { d: down("firstpr", "backlog"), title: "Ready for Sprint 1", note: "Every member has been through the gate once. The Product Owner fills the backlog and the first Sprint Planning can start." },
    { ret: true, d: `M${B.verify.cx - 30} ${B.verify.t}L${B.verify.cx - 30} ${ret}L${B.rules.cx + 30} ${ret}L${B.rules.cx + 30} ${B.rules.t - 3}`, title: "A verify line fails", note: "Go back to the step that failed, fix it (with the script, or on the browser checklist), and run the verify step again.", label: [gapX(4), ret + 15, "verify fails: fix that step, verify again"] },
    { ret: true, d: `M${B.backlog.cx} ${B.backlog.b}L${B.backlog.cx} ${bot}L${B.org.cx} ${bot}L${B.org.cx} ${B.org.b + 3}`, title: "End of term, next group", note: "At the end of the term, members go read-only and the repos are archived, so the record stays. The next class or team gets a new organization from the same kit.", label: [(B.org.cx + B.backlog.cx) / 2, bot - 6, "end of term: archive and keep the record; the next class or team starts a new org from the same kit"] },
  ];
}
const EDGES = edges();

interface Tip { title: string; note: string; x: number; y: number; link: boolean }

export default function ScrumSetupFlow({
  links = {},
  onSelect,
}: {
  links?: Partial<Record<SetupNodeId, string>>;
  /** When set, clicking a box (or Enter on it) calls this instead of following a link. */
  onSelect?: (id: SetupNodeId) => void;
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
          aria-label="Swimlane diagram of Sprint 0, setting up a new development group on GitHub: create the organization, give the Scrum roles their teams, create the product repo from its template with its conventions file, protect master with rulesets, build the Scrum board and its fields, install the AI reviewer, verify, invite the members, set up their coding agents and merge a first pull request each, ending at a backlog ready for Sprint 1, with return paths for failed verify steps and for the next class or team."
        >
          <defs>
            <marker id="ssf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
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
          <text className="saf-lane-label" x={14} y={59}>Done by</text>
          <text className="saf-lane-label" x={14} y={97}>Checked by</text>
          {HOW.map((b) => band(b, 40, "event"))}
          {CHECK.map((b) => band(b, 78, "loop"))}

          {EDGES.map((e, i) => (
            <g key={i} className="saf-edge" {...hover(e.title, e.note)}>
              <path className={"saf-line" + (e.ret ? " ret" : "")} d={e.d} markerEnd="url(#ssf-arr)" />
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
        narrow, scroll the diagram sideways to see the whole setup.
        {onSelect
          ? " Click a box for its details and the GitHub actions that do it."
          : hasLinks && " Boxes with a link open the real file, board or repository."}
      </p>
      <div className="saf-legend">
        <span><i className="sw" />A person or a Scrum role</span>
        <span><i className="sw agent" />A coding agent, AI reviewer or agent file</span>
        <span><i className="sw code" />Something in the GitHub organization</span>
        <span><i className="sw board" />The Scrum board</span>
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
