import { useCallback, useState } from "react";
import ScrumAgentFlow, { NODES as SPRINT_NODES, type FlowNodeId } from "./figures/ScrumAgentFlow";
import ScrumSetupFlow, { NODES as SETUP_NODES, type SetupNodeId } from "./figures/ScrumSetupFlow";
import FlowActionsDialog from "./FlowActionsDialog";
import { SETUP_ACTIONS, SPRINT_ACTIONS, allSetupChecks, setupIssueUrl } from "../data/flowActions";
import { useFlowTarget } from "../lib/flowTarget";

/** The sprint diagram, with a details-and-actions dialog on every box. */
export function SprintFlow() {
  const t = useFlowTarget();
  const [id, setId] = useState<FlowNodeId | null>(null);
  const close = useCallback(() => setId(null), []);
  const node = id ? SPRINT_NODES.find((n) => n.id === id) : undefined;
  return (
    <>
      <ScrumAgentFlow onSelect={setId} />
      {node && <FlowActionsDialog node={node} actions={SPRINT_ACTIONS(t)[node.id]} onClose={close} />}
    </>
  );
}

/** The Sprint 0 diagram, with a details-and-actions dialog on every box. */
export function SetupFlow() {
  const t = useFlowTarget();
  const [id, setId] = useState<SetupNodeId | null>(null);
  const close = useCallback(() => setId(null), []);
  const node = id ? SETUP_NODES.find((n) => n.id === id) : undefined;
  return (
    <>
      <ScrumSetupFlow onSelect={setId} />
      {node && (
        <FlowActionsDialog
          node={node}
          actions={SETUP_ACTIONS(t)[node.id]}
          checks={node.id === "verify" ? allSetupChecks(t) : undefined}
          extra={
            node.id === "roles" || node.id === "verify" ? (
              <section>
                <h3>The setup issue</h3>
                <p className="fa-hint">One checkbox per box, so Sprint 0 is tracked like any other work. Open it once the product repo exists.</p>
                <a className="fa-link" href={setupIssueUrl(t, SETUP_NODES)} target="_blank" rel="noreferrer">
                  Open a pre-filled “Set up {t.org}” issue ↗
                </a>
              </section>
            ) : undefined
          }
          onClose={close}
        />
      )}
    </>
  );
}

/** A pre-filled setup issue link, for the Sprint 0 page. */
export function SetupIssueLink() {
  const t = useFlowTarget();
  return (
    <a className="fa-link" href={setupIssueUrl(t, SETUP_NODES)} target="_blank" rel="noreferrer">
      Open a pre-filled “Set up {t.org}” issue in {t.org}/{t.repo} ↗
    </a>
  );
}
