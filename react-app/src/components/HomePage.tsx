import { COURSE } from "../data/course";
import ScrumAgentFlow from "./figures/ScrumAgentFlow";
import {
  LAB_COUNT,
  LAB_HOURS,
  MODULE_COUNT,
  UNIT_COUNT,
  UNITS,
} from "../data/modules";

export default function HomePage() {
  return (
    <article className="home" id="top">
      <p className="kicker">{COURSE.audience}</p>
      <h1>{COURSE.heading}</h1>
      <p className="tagline">{COURSE.tagline}</p>
      <p className="schedule">
        {MODULE_COUNT} modules · {LAB_COUNT} lab sittings · about{" "}
        {Math.round(LAB_HOURS)} hours of lab work
      </p>
      <p className="contact">
        <b>Assumed:</b> {COURSE.prerequisites}
      </p>
      <p className="contact">
        <b>Status:</b> {COURSE.status}
      </p>

      {/* Every number here is derived from the registry. */}
      <div className="stat-row">
        <span><b>{UNIT_COUNT}</b> units</span>
        <span><b>{MODULE_COUNT}</b> modules</span>
        <span><b>{LAB_COUNT}</b> lab sittings</span>
        <span><b>~{Math.round(LAB_HOURS)}</b> hours of lab</span>

      </div>

      <section id="thesis">
        <h2>Course thesis</h2>
        <p>{COURSE.thesis}</p>
        {COURSE.premise.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      <section id="the-flow">
        <h2>The process on one page</h2>
        <p>
          One sprint, read left to right. People decide and review, coding agents do the work
          inside a brief, and the repository and the Scrum board record every step. The two bands
          on top line up the Scrum events with the agentic loop they already cover. Every module
          covers part of this diagram; <a href="#/flow">open it full width</a>. Setting up a new
          group and its project before the first sprint has a diagram of its own,{" "}
          <a href="#/setup">Sprint 0</a>.
        </p>
        <ScrumAgentFlow />
      </section>

      <section id="product">
        <h2>The product: {COURSE.product.name}</h2>
        <p>
          Every lab works on {COURSE.product.name}, {COURSE.product.what}. It installs with
          Node alone, ships with tests and a build gate, and has a backlog of epics big enough for
          two sprint teams. Each new class or team starts from its template.
        </p>
      </section>

      <section id="outcomes">
        <h2>What you will be able to do</h2>
        <ol className="outcomes">
          {COURSE.outcomes.map((o, i) => (
            <li key={i}>{o}</li>
          ))}
        </ol>
      </section>

      <section id="format">
        <h2>Format</h2>
        <p>{COURSE.format}</p>
      </section>

      <section id="units">
        <h2>The {UNIT_COUNT} units</h2>
        <div className="unit-cards">
          {UNITS.map((u) => (
            <a className="unit-card" key={u.number} href={`#/m/${u.modules[0].id}`}>
              <div className="uc-no">Unit {u.number}</div>
              <div className="uc-title">{u.title}</div>
              <div className="uc-theme">{u.theme}</div>
              <div className="uc-mods">
                Modules {u.modules[0].number}
                {u.modules.length > 1 && `–${u.modules[u.modules.length - 1].number}`} ·{" "}
                {u.modules.reduce((n, m) => n + m.labs.length, 0)} lab sittings
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="course-path">
        <h2>Where it fits</h2>
        <p>
          A short course on its own, and the source of the process pages the longer courses
          borrow.
        </p>
        <div className="unit-cards">
          {COURSE.related.map((c) => (
            <a className="unit-card" key={c.url} href={c.url} target="_blank" rel="noreferrer">
              <div className="uc-no">Related course</div>
              <div className="uc-title">{c.title} ↗</div>
              <div className="uc-theme">{c.use}</div>
            </a>
          ))}
        </div>
      </section>

      <section id="assessment">
        <h2>How the work is judged</h2>
        <ul className="topics">
          {COURSE.assessment.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>

      <section id="out-of-scope">
        <h2>Out of scope</h2>
        <p>{COURSE.outOfScope}</p>
      </section>

      <section id="integrity">
        <h2>On AI assistance</h2>
        <p>{COURSE.integrity}</p>
      </section>
    </article>
  );
}
