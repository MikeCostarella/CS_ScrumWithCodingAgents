import { useEffect, useState } from "react";
import HomePage from "./components/HomePage";
import SyllabusPage from "./components/SyllabusPage";
import ModulePage from "./components/ModulePage";
import NotesPage from "./components/NotesPage";
import GlossaryPage from "./components/GlossaryPage";
import ResourcesPage from "./components/ResourcesPage";
import SearchPage from "./components/SearchPage";
import SearchBox from "./components/SearchBox";
import BuildStamp from "./components/BuildStamp";
import CopyLink from "./components/CopyLink";
import MainMenu from "./components/MainMenu";
import ReadAloud from "./components/ReadAloud";
import FlowPage from "./components/FlowPage";
import SetupPage from "./components/SetupPage";
import { MODULE_BY_ID, UNITS, validateRegistry } from "./data/modules";
import { COURSE } from "./data/course";

// Hash-based routing — no router dependency, and it works on GitHub Pages
// project sites without any 404 rewriting.
//
// A route may carry a query after the path: "#/search?q=registry" or
// "#/m/m11?s=lab-11a", where s names a section to scroll to.
type Route =
  | { page: "home" }
  | { page: "syllabus" }
  | { page: "resources" }
  | { page: "glossary" }
  | { page: "flow" }
  | { page: "setup" }
  | { page: "notes"; id: string }
  | { page: "search"; query: string }
  | { page: "module"; id: string };

interface Location {
  route: Route;
  /** Section id from ?s=, scrolled to after the page renders. */
  section: string | null;
  /** Bumped on every hash event so repeat navigations still scroll. */
  nonce: number;
}

function parseHash(nonce: number): Location {
  const raw = window.location.hash;
  const qi = raw.indexOf("?");
  const path = qi === -1 ? raw : raw.slice(0, qi);
  const params = new URLSearchParams(qi === -1 ? "" : raw.slice(qi + 1));

  const route = ((): Route => {
    const m = /^#\/m\/([a-z0-9]+)(\/notes)?$/.exec(path);
    if (m && MODULE_BY_ID[m[1]]) return m[2] ? { page: "notes", id: m[1] } : { page: "module", id: m[1] };
    if (path === "#/glossary") return { page: "glossary" };
    if (path === "#/flow") return { page: "flow" };
    if (path === "#/setup") return { page: "setup" };
    if (path === "#/syllabus") return { page: "syllabus" };
    if (path === "#/resources") return { page: "resources" };
    if (path === "#/search") return { page: "search", query: params.get("q") ?? "" };
    return { page: "home" };
  })();

  return { route, section: params.get("s"), nonce };
}

function useLocation(): Location {
  const [loc, setLoc] = useState<Location>(() => parseHash(0));
  useEffect(() => {
    let n = 0;
    const onHash = () => setLoc(parseHash(++n));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return loc;
}

const TOP_LINKS: { href: string; label: string; page: Route["page"] }[] = [
  { href: "#/", label: "Home", page: "home" },
  { href: "#/setup", label: "Sprint 0", page: "setup" },
  { href: "#/flow", label: "The Flow", page: "flow" },
  { href: "#/syllabus", label: "Syllabus", page: "syllabus" },
  { href: "#/resources", label: "Resources", page: "resources" },
  { href: "#/glossary", label: "Glossary", page: "glossary" },
];

export default function App() {
  const { route, section, nonce } = useLocation();
  const activeModId = route.page === "module" || route.page === "notes" ? route.id : null;

  // Registry integrity is checked at runtime in dev. A bad edit to a unit file
  // should fail loudly, not render a subtly wrong syllabus.
  const problems = import.meta.env.DEV ? validateRegistry() : [];

  // Scroll: to the section a search result asked for, otherwise to the top.
  useEffect(() => {
    if (section) {
      const el = document.getElementById(section);
      if (el) {
        el.scrollIntoView({ block: "start", behavior: "smooth" });
        el.classList.add("section-flash");
        const t = window.setTimeout(() => el.classList.remove("section-flash"), 1600);
        return () => window.clearTimeout(t);
      }
    }
    // nonce 0 is the first render: leave the browser's own scroll position.
    if (nonce > 0) window.scrollTo(0, 0);
    return;
  }, [route, section, nonce]);

  return (
    <div className="app">
      <header className="masthead">
        <MainMenu />
        <a className="brand" href="#/">
          <h1>&#129517; {COURSE.siteTitle}</h1>
          <div className="sub">Self-directed · a team on GitHub, with coding agents in the loop</div>
        </a>
        <SearchBox />
        <nav className="top-links">
          {TOP_LINKS.map((l) => (
            <a key={l.href} href={l.href} className={route.page === l.page ? "on" : ""}>
              {l.label}
            </a>
          ))}
        </nav>
        <CopyLink />
        <BuildStamp />
      </header>

      <div className="body">
        <aside className="sidebar">
          {UNITS.map((u) => (
            <div className="nav-unit" key={u.number}>
              <div className="nav-unit-title">Unit {u.number} · {u.title}</div>
              {u.modules.map((m) => (
                <a
                  key={m.id}
                  href={`#/m/${m.id}`}
                  className={"nav-mod" + (m.id === activeModId ? " on" : "")}
                >
                  <span className="nm-no">{m.number}</span> {m.title}
                </a>
              ))}
            </div>
          ))}
        </aside>

        <main className={"content" + (route.page === "flow" || route.page === "setup" ? " content-wide" : "")}>
          {problems.length > 0 && (
            <div className="callout callout-warning">
              <b>Registry problems ({problems.length})</b>
              <ul className="topics">
                {problems.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          )}

          {route.page === "home" && <HomePage />}
          {route.page === "syllabus" && <SyllabusPage />}
          {route.page === "resources" && <ResourcesPage />}
          {route.page === "search" && <SearchPage query={route.query} />}
          {route.page === "module" && <ModulePage mod={MODULE_BY_ID[route.id]} />}
          {route.page === "notes" && <NotesPage mod={MODULE_BY_ID[route.id]} />}
          {route.page === "glossary" && <GlossaryPage />}
          {route.page === "flow" && <FlowPage />}
          {route.page === "setup" && <SetupPage />}
        </main>
      </div>

      <footer className="footer">
        <span>
          Course by {COURSE.author} ·{" "}
          <a className="contact-link" href={`mailto:${COURSE.contactEmail}`}>
            {COURSE.contactEmail}
          </a>{" "}
          · Content{" "}
          <a className="contact-link" href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noreferrer">
            CC BY-NC-SA 4.0
          </a>
          , code{" "}
          <a className="contact-link" href="https://github.com/MikeCostarella/CS_ScrumWithCodingAgents/blob/main/LICENSE.md" target="_blank" rel="noreferrer">
            MIT
          </a>
        </span>
        <BuildStamp />
      </footer>

      <ReadAloud />
    </div>
  );
}
