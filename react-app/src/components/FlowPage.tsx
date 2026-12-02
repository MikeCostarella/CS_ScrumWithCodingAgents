import ScrumAgentFlow from "./figures/ScrumAgentFlow";

// The course diagram on its own page, at full content width, for teaching from
// a projector or sharing a link: #/flow.
export default function FlowPage() {
  return (
    <article className="page flow-page" id="top">
      <h1>One sprint, people and agents</h1>
      <p className="lede">
        Read it left to right. People decide and review, coding agents do the work inside a brief,
        and the repository and the Scrum board record every step. The two bands on top line up the
        Scrum events with the agentic loop: each event already covers one of the loop's steps.
        It starts at a Backlog that already exists; how the group, its repository and its board
        get set up the first time is <a href="#/setup">Sprint 0</a>.
      </p>
      <ScrumAgentFlow />
      <section id="three-rules">
        <h2>The three rules behind it</h2>
        <ul className="topics">
          <li>
            <b>People own the decisions.</b> The Product Owner orders the backlog, the team commits
            to the sprint, a developer owns each story, and a person approves and merges every pull
            request. An agent never moves a card to Done or merges its own work.
          </li>
          <li>
            <b>Agents work inside a brief.</b> The story's acceptance checklist is the agent's
            brief. It proposes a plan, a person approves it, and it executes and tests; the
            developer reads the diff before anything is committed.
          </li>
          <li>
            <b>GitHub keeps the record.</b> The board is the truth at the Daily Scrum. Every
            branch, commit and pull request links back to its issue, so a feature can be traced
            from a roadmap theme to a tagged release.
          </li>
        </ul>
      </section>
    </article>
  );
}
