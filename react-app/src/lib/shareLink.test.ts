import { describe, expect, it } from "vitest";
import { hashToQuery, queryToHash } from "./shareLink";

describe("course copy link (copy-link-query)", () => {
  const pairs: [string, string][] = [
    ["#/m/m02", "?page=m/m02"],
    ["#/m/m02/notes?s=topic-3", "?page=m/m02/notes&s=topic-3"],
    ["#/search?q=rule%20set", "?page=search&q=rule%20set"],
    ["#/glossary?s=letter-R", "?page=glossary&s=letter-R"],
    ["#/?s=thesis", "?s=thesis"],
  ];
  it("never puts a # in the copied form, and comes back to the same address", () => {
    for (const [hash, query] of pairs) {
      expect(hashToQuery(hash)).toBe(query);
      expect(query).not.toContain("#");
      expect(queryToHash(query)).toBe(hash);
    }
  });
  it("front page is a bare link; a tracker alone is not a course link", () => {
    expect(hashToQuery("")).toBe("");
    expect(hashToQuery("#/")).toBe("");
    expect(queryToHash("?utm_source=x")).toBeNull();
  });
  it("the section being read replaces the one the address came with", () => {
    expect(hashToQuery("#/m/m02?s=topics", "lab-2a")).toBe("?page=m/m02&s=lab-2a");
    expect(hashToQuery("#/m/m02?s=topics", null)).toBe("?page=m/m02");
  });
});
