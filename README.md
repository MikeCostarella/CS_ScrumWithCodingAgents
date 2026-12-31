# Scrum with GitHub and Coding Agents

A short, self-directed course on running a software team on GitHub where
coding agents do much of the work and Scrum keeps track of all of it.

Created by Mike Costarella, Costarella Innovations, LLC.

**Live site:** https://mikecostarella.github.io/CS_ScrumWithCodingAgents/

Seven modules in three units. The course diagram (one sprint, four
swimlanes: people, coding agents, the repository and the Scrum board) is the
map; each module covers part of it. Every lab works on **TownSquare**, a small
community events app made for the course.

| Unit | Modules |
|---|---|
| 1. The Map and the Team | 1 The map · 2 Set up the organization from scratch |
| 2. One Story, Start to Finish | 3 Understand · 4 Plan · 5 Execute · 6 Test and Validate |
| 3. Ship and Improve | 7 Release and inspect (capstone: one full sprint) |

Module 2 sets up a GitHub organization for a class or team from scratch, with
a script for what the GitHub API can do and a checklist for the rest. Each
step also has a verify form, for organizations that already exist.

## Where it sits

```
Software Tools and Practices  (where the process was first practiced)
              |
              v
Scrum with GitHub and Coding Agents  --->  Agentic Software Engineering
   (the team process)                         (the agents themselves)
```

## The diagram

`react-app/src/components/figures/ScrumAgentFlow.tsx` and its `.css` are
self-contained, so the diagram can be copied into another course site as is.
Pass `links` to make boxes open real files, boards or repositories.

`ScrumSetupFlow.tsx` is its companion, **Sprint 0**: setting up a new group and
its project on GitHub from nothing (organization, teams, repo from template,
rulesets, board, apps, verify, invite, first PRs), ending at the Backlog where
the sprint diagram starts. It shares `ScrumAgentFlow.css`. Live at `#/setup`
and on Module 2.

Both diagrams take an `onSelect` prop. On this site every box opens a
details-and-actions panel (`FlowActionsDialog.tsx`, data in
`src/data/flowActions.ts`): the steps, links into GitHub pre-filled where
GitHub allows it (new repo from template, new issue, pull request, release),
the `gh` commands for PowerShell, the checks, and an agent brief for the steps
an agent may do. The reader's organization, repo and template are typed once
and kept in the browser. The Sprint 0 page also opens a pre-filled
"Set up ORG" issue with one checkbox per box.

## The site

Built on the course-site pattern: a typed registry in `react-app/src/data`
drives navigation, the syllabus, the counts and the search index, with hash
routing and section deep links. The build runs the test suite before it bundles.

PowerShell:

```powershell
cd C:\projects\CS_ScrumWithCodingAgents\react-app; npm install; npm run dev
```

```powershell
cd C:\projects\CS_ScrumWithCodingAgents\react-app; npm test; npx tsc --noEmit; npm run build
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: install, test, build,
publish to GitHub Pages. The build stamp in the menu and footer shows which
build is live.

## License

Course content: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
Code: MIT. See [LICENSE.md](LICENSE.md).
