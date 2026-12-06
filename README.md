# Next.js + Convex agent starter

An agent-ready starter for building web applications with Next.js App Router,
Convex, Better Auth, Tailwind CSS, shadcn/ui, and AI Elements.

Agents and developers work from this repository root. The runnable application
and all Convex backend code live in [`apps/`](./apps/).

## Repository layout

```text
.
|-- .agents/          # Skills for agents that use the .agents convention
|-- .claude/          # The same bundled skills for Claude-compatible agents
|-- apps/             # Next.js application and Convex backend
|   |-- app/          # Next.js App Router
|   |-- components/   # Application, shadcn/ui, and AI Elements components
|   |-- convex/       # Convex functions, auth, config, and generated types
|   |-- lib/          # Shared application modules
|   `-- public/       # Static assets
|-- scripts/          # Guided setup runner
|-- specs/e2e/        # Persistent browser-test handoffs, created as needed
|-- AGENTS.md         # Repository rules for compatible coding agents
|-- CLAUDE.md         # Equivalent repository rules for Claude Code
`-- package.json      # Root command facade; dependencies remain in apps/
```

## Agent workflow

Start a new application by invoking `/planora-product-kit` and describing the
product you want to build. Planora creates the product requirements and ordered
execution work under `.planora/`. Subsequent implementation is routed through
the bundled `/feature`, `/bug`, and `/chore` workflows.

Browser E2E validation is intentionally a separate step. Implementation skills
classify it as required, recommended, or unnecessary and provide an E2E handoff
when applicable. Open a dedicated task, enable the host's browser capability,
and invoke `/e2e-tester` with that handoff. E2E may run in the implementation
task only when it was explicitly requested and browser automation is available.

Material frontend work automatically layers the bundled `ui-design` and
`ui-review` skills over the selected implementation workflow. The identity in
`.planora/UI/` remains authoritative; optional `/prototype` and
`/pick-ui-library` commands handle unresolved alternatives and dependency
selection without silently changing production code.

## Requirements

- Node.js 20.9 or newer (Node.js 22 is recommended; see `.nvmrc`)
- npm 10 or newer
- Python 3 for the bundled Planora validation scripts
- Git
- A Convex account, or a local Convex deployment
- A supported coding agent; tutorials prioritize Antigravity, with Codex as the
  recommended alternative
- A Google OAuth web client only when Google sign-in is selected

## First-time setup

Open an interactive terminal in the repository root and run:

```bash
npm run setup
```

The guided installer checks prerequisites, optionally initializes Git, installs
dependencies, creates the local environment file, lets you choose authentication
methods, connects a Convex development project, and offers to push the starter
functions. It never targets production.

Check prerequisites without changing anything:

```bash
npm run setup:check
```

After setup, start the full development environment:

```bash
npm run dev
```

This runs the Convex watch/deploy loop and Next.js together. If separate
terminals are preferable, use:

```bash
npm run dev:convex
npm run dev:web
```

Open `http://localhost:3000`.

## Customizing the starter

Application branding is centralized in `apps/lib/site-config.ts`. Change the
name and description there, then replace `apps/public/planora-logo.png` and the
favicon if the project uses custom artwork.

The package name in `apps/package.json` and the selected Convex project name do
not need to match. Convex project identity is stored only in the uncommitted
`apps/.env.local` deployment configuration.

## Validation

Before Convex is configured, validate the portable starter and skills:

```bash
npm run check:template
```

After setup, run the complete application quality gate:

```bash
npm run check
```

It runs linting, TypeScript checking, maintained Planora skill tests, the npm
security audit, and a production Next.js build. It deliberately does not push
Convex code. After editing Convex code, additionally run against the selected
development deployment:

```bash
npm --prefix apps exec -- convex dev --once
```

## Production notes

- Configure production `SITE_URL`, enabled authentication methods, and OAuth
  redirect origins before deployment.
- Store `CONVEX_DEPLOY_KEY` and deployment secrets in the hosting provider, not
  in the repository.
- Run `npx convex deploy` only against a deliberately selected production
  project.
- Google sign-in is recommended but optional. Email/password can be used alone,
  but email verification and password recovery must be configured before a
  public production release.

For detailed implementation notes inside the codebase, see
[`apps/README.md`](./apps/README.md).

## Planora planning documents

Planora creates [.planora/](.planora/) at the project root when
`$planora-product-kit` is invoked. It contains `README.md`, `manifest.json`,
`PRD/`, applicable `UI/` or `DX/` guides, and `EXECUTION/TODO.md`.
Keep these documents in Git. The starter does not include an empty package.
Use `$planora-status` to inspect progress, `$planora-next` to execute one item,
and `$planora-change` to revise the plan. Resolve this project-level package
when working from subdirectories such as `apps/`; follow the location rules
in the Planora skills.
