import { useState } from "react";
import { queryLink } from "../lib/shareLink";

/**
 * Copies the page now showing as a link with no "#" in it (fleet standard
 * copy-link-query): some places a link is pasted cut it off at the "#".
 * The link carries the page and the section being read, so whoever opens it
 * lands on the same spot.
 */
export default function CopyLink() {
  const [done, setDone] = useState(false);
  const copy = async () => {
    const link = queryLink();
    try {
      await navigator.clipboard.writeText(link);
      setDone(true);
      window.setTimeout(() => setDone(false), 1600);
    } catch {
      /* clipboard blocked: hand the link over so it can still be copied */
      window.prompt("Copy this link:", link);
    }
  };
  return (
    <button
      type="button"
      className={"copy-link" + (done ? " done" : "")}
      title="Copy a link to this page, at the section you are reading, to send to someone. Whoever opens it lands on the same spot."
      aria-label="Copy a link to this page"
      onClick={copy}
    >
      <span aria-hidden="true">&#128279;</span>
      <span className="copy-link-text">{done ? "Link copied" : "Copy link"}</span>
    </button>
  );
}
