import { SetupFlow, SetupIssueLink } from "./FlowWithActions";
import { TargetFields } from "./FlowActionsDialog";

// Sprint 0 on its own page, at full content width: #/setup. The companion to
// the sprint diagram on #/flow, which starts where this one ends.
export default function SetupPage() {
  return (
    <article className="page flow-page" id="top">
      <h1>Sprint 0: a new group and its project</h1>
      <p className="lede">
        Before the first sprint, a new class or team needs a place to work: a GitHub organization,
        teams for the Scrum roles, a product repository with master protected, a board, and the
        apps the agents use. Read it left to right. The top band says how each step is done; the
        second says how it is checked. It ends at the Backlog, which is where{" "}
        <a href="#/flow">the sprint diagram</a> begins. Module 2,{" "}
        <a href="#/m/m02">Set up the organization from scratch</a>, works through it as a lab.
      </p>
      <section id="your-org" className="fa-page-target">
        <h2>Your organization</h2>
        <p>
          Every box opens its steps, the GitHub pages that do it (pre-filled where GitHub allows),
          the <code>gh</code> commands, the checks, and a brief for a coding agent where an agent may
          do the step. Fill these in once; this browser remembers them.
        </p>
        <TargetFields />
        <p>
          Track Sprint 0 like any other work: <SetupIssueLink />
        </p>
      </section>
      <SetupFlow />
      <section id="setup-rules">
        <h2>The three rules behind it</h2>
        <ul className="topics">
          <li>
            <b>One organization per group.</b> Each class or team gets its own, so it can be set up,
            checked and archived without touching anyone else's board, teams or history.
          </li>
          <li>
            <b>Permissions come from teams and rules, never from people.</b> Scrum roles become
            teams, teams get repository access, and rulesets protect master for everyone, owners
            included. Agents work with their member's access and never get merge rights of their
            own.
          </li>
          <li>
            <b>Setup is done when it is proven.</b> The verify report passes, a direct push to
            master is refused, and every member has merged one pull request through the gate.
          </li>
        </ul>
      </section>
    </article>
  );
}
