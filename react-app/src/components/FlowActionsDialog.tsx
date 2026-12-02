import { useEffect, useRef } from "react";
import CopyCode from "./CopyCode";
import type { ActionCode, NodeActions } from "../data/flowActions";
import { isPlaceholder, setFlowTarget, useFlowTarget, type FlowTarget } from "../lib/flowTarget";

export interface DialogNode { id: string; title: string; sub: string; note: string }

/** The GitHub org, repo and template every link and command is built from. */
export function TargetFields({ compact = false }: { compact?: boolean }) {
  const t = useFlowTarget();
  const field = (key: keyof FlowTarget, label: string, hint: string) => (
    <label className="fa-field">
      <span>{label}</span>
      <input
        value={t[key]}
        spellCheck={false}
        placeholder={hint}
        onChange={(e) => setFlowTarget({ [key]: e.target.value.trim() })}
      />
    </label>
  );
  return (
    <div className={"fa-target" + (compact ? " compact" : "")}>
      {field("org", "Organization", "your-org")}
      {field("repo", "Product repo", "townsquare")}
      {field("template", "Template (owner/name)", "owner/name")}
    </div>
  );
}

function agentBrief(t: FlowTarget, node: DialogNode, a: NodeActions, checks: ActionCode[]) {
  const lines = [
    `You are working in the GitHub repository ${t.org}/${t.repo}.`,
    `Task: ${node.title} (${node.sub}).`,
    "",
    `Context: ${node.note}`,
    "",
    "Steps:",
    ...(a.agentSteps ?? a.steps).map((s, i) => `${i + 1}. ${s}`),
  ];
  if (a.commands?.length && !a.agentSteps) lines.push("", "Commands you may use (Windows PowerShell):", ...a.commands.map((c) => c.code));
  if (checks.length) lines.push("", "Done when these checks pass:", ...checks.map((c) => c.code));
  lines.push(
    "",
    "Rules:",
    "- Propose a plan first and wait for my approval before changing anything.",
    "- Never push to master, merge a pull request, or change rulesets, team permissions or app installs.",
    "- Replace CAPITALIZED placeholders only with values I give you; ask if one is missing.",
    "- When done, report what you changed and the output of the checks.",
  );
  return lines.join("\n");
}

const PLACEHOLDERS = /\b(ISSUE_NUMBER|PR_NUMBER|EPIC_NUMBER|PROJECT_NUMBER|USERNAME|STORY TITLE|THEME|SPRINT|WHAT)\b/;

export default function FlowActionsDialog({
  node,
  actions,
  checks,
  extra,
  onClose,
}: {
  node: DialogNode;
  actions: NodeActions | undefined;
  /** Checks to show; defaults to the node's own. */
  checks?: ActionCode[];
  extra?: React.ReactNode;
  onClose: () => void;
}) {
  const t = useFlowTarget();
  const panel = useRef<HTMLDivElement>(null);
  const verify = checks ?? actions?.verify ?? [];

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fa-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="fa-panel" role="dialog" aria-modal="true" aria-labelledby="fa-title" tabIndex={-1} ref={panel}>
        <header className="fa-head">
          <div>
            <h2 id="fa-title">{node.title}</h2>
            <p className="fa-sub">{node.sub}</p>
          </div>
          <button type="button" className="fa-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>

        <div className="fa-body">
          <p className="fa-note">{node.note}</p>

          {actions?.caution && <div className="callout callout-warning fa-caution">{actions.caution}</div>}

          {actions && actions.steps.length > 0 && (
            <section>
              <h3>Steps</h3>
              <ol className="fa-steps">
                {actions.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </section>
          )}

          {(actions?.links?.length || actions?.commands?.length || verify.length) ? (
            <section>
              <h3>Your organization</h3>
              {isPlaceholder(t) && (
                <p className="fa-hint">Fill these in once; every link and command below uses them, and this browser remembers them.</p>
              )}
              <TargetFields compact />
            </section>
          ) : null}

          {actions?.links && actions.links.length > 0 && (
            <section>
              <h3>Do it in GitHub</h3>
              <div className="fa-links">
                {actions.links.map((l) => (
                  <a key={l.label} className="fa-link" href={l.href} target="_blank" rel="noreferrer">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </section>
          )}

          {actions?.commands && actions.commands.length > 0 && (
            <section>
              <h3>Or with the GitHub CLI</h3>
              {actions.commands.map((c) => (
                <div key={c.label} className="fa-cmd">
                  <div className="fa-cmd-label">{c.label}</div>
                  <CopyCode text={c.code} />
                </div>
              ))}
              {actions.commands.some((c) => PLACEHOLDERS.test(c.code)) && (
                <p className="fa-hint">Replace the CAPITALIZED words, such as ISSUE_NUMBER, with your own values.</p>
              )}
            </section>
          )}

          {verify.length > 0 && (
            <section>
              <h3>Check it</h3>
              {verify.map((c) => (
                <div key={c.label} className="fa-cmd">
                  <div className="fa-cmd-label">{c.label}</div>
                  <CopyCode text={c.code} />
                </div>
              ))}
            </section>
          )}

          {actions?.agent && (
            <section>
              <h3>Hand it to a coding agent</h3>
              <p className="fa-hint">A brief for this step, with the rules an agent works inside. Paste it into the agent in your clone.</p>
              <CopyCode text={agentBrief(t, node, actions, verify)} />
            </section>
          )}

          {extra}

          {!actions && <p className="fa-hint">Nothing to do in GitHub for this one.</p>}
        </div>
      </div>
    </div>
  );
}
