import { useSyncExternalStore } from "react";

/**
 * The GitHub organization, product repo and template the diagram dialogs
 * point at. Typed once, kept in this browser, shared by every dialog.
 * Placeholders until the reader fills them in.
 */
export interface FlowTarget {
  org: string;
  repo: string;
  /** owner/name of the template repository the product repo is created from. */
  template: string;
}

export const PLACEHOLDER: FlowTarget = { org: "your-org", repo: "townsquare", template: "template-owner/townsquare-template" };
const KEY = "scwa-flow-target";

function load(): FlowTarget {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) return { ...PLACEHOLDER, ...(JSON.parse(raw) as Partial<FlowTarget>) };
  } catch {
    /* storage unavailable: use the placeholders */
  }
  return PLACEHOLDER;
}

let current: FlowTarget = load();
const listeners = new Set<() => void>();

export function setFlowTarget(next: Partial<FlowTarget>) {
  current = { ...current, ...next };
  try {
    window.localStorage.setItem(KEY, JSON.stringify(current));
  } catch {
    /* keep it for this visit only */
  }
  listeners.forEach((l) => l());
}

export function useFlowTarget(): FlowTarget {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => current,
  );
}

export const isPlaceholder = (t: FlowTarget) => t.org === PLACEHOLDER.org || t.repo === "";

/** Builds a URL with query parameters, encoding spaces as + the way GitHub's docs show. */
export function withQuery(base: string, params: Record<string, string>) {
  const q = new URLSearchParams(params).toString();
  return q ? `${base}?${q}` : base;
}
