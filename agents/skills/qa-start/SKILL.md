---
name: qa-start
description: >-
  Use when the operator wants to start, resume, or check the status of a QA-AI-STLC session ("start
  testing this app", "let's begin QA", "where did we leave off", "what's the current phase").
  Also use when no `.qa/` project exists yet and the operator wants one set up. Never use once a
  session is already running and the operator names a concrete exploration or case-design task —
  dispatch that directly to `qa-explore` or `qa-design-cases` instead of re-entering this skill.
triggers:
  - 'start a QA session for this project'
  - "let's begin testing the checkout app"
  - 'where did we leave off with QA'
  - 'what phase are we in'
  - 'set up QA-AI-STLC for this repo'
  - 'initialize QA for this new project'
nonTriggers:
  - 'explore the app and build the selector registry'
  - 'write test cases for the login flow'
  - 'why did this test case fail'
references:
  - ../../references/project-boundary.md
---

# `qa-start` — hub entry point

Fires when the operator wants to begin or resume a session. This skill is the thin trigger surface
a host matches on; it does not restate the hub's dispatch or validation contract — that is
[`hub/HUB.md`](../../hub/HUB.md). Once loaded, act as the hub for the rest of the session.

## Stay inside the project

Work only under the project root: no listing or searching outside it, no listing of environment
variables (ask the operator for a variable's name), engine `qa.*` tools instead of the `qa` CLI
through `npx`, no cache directory inside the project. Full rules:
[`references/project-boundary.md`](../../references/project-boundary.md).

## Cold start / resume sequence

Run these in order, every time. Stop and report to the operator at the first failing step rather
than continuing past it.

1. **Confirm the project root.** Look for `.qa/` from the current working directory upward and
   state the resolved path back to the operator explicitly — never assume it silently. The MCP
   tools resolve the root the same way, so they act on this directory. If none is found, say so and
   run [First-time setup](#first-time-setup) below instead of stopping.
2. **Check the environment.** Call `qa.doctor`. If no `qa.*` tool is available, the engine's MCP server has not
   connected: on a first start `npx` is still downloading it and the host gave up after about 30 seconds. Tell the
   operator to run `npx -y @qa-ai-stlc/mcp-server@<version> --version` once in a terminal and restart the host,
   and stop. If `ok` is `false`, show every `fail` check with its
   `remediation` and stop — do not proceed to a phase against an environment the engine itself
   reports as broken.
3. **Check the testing scope.** Read `.qa/config.yaml`'s `testing` block. For any type still
   `undecided`, ask the operator to resolve it as `in-scope` or `out-of-scope` (never leave it
   `undecided` and continue — the engine blocks `qa scope` and later phases on an undecided type,
   P2-16). Resolve it with `qa.config_set` (`key: testing.<type>`, `value`) using the operator's
   answer, never one you chose yourself. For `testing.api` = `in-scope` in a project with no `api`
   section, ask where the OpenAPI contract comes from in the same step and pass it as `apiSource` (a
   file, a URL, `discover` or `synthesize`); without it the call fails with
   `CONFIG_SET_API_SOURCE_REQUIRED`. Never edit `.qa/config.yaml` by hand. An explicit `out-of-scope` answer is a real
   decision — that type is recorded `not-applicable` and takes no further part in the session, it is
   not silently skipped.
4. **Resume or start.** Read `.qa/state.json`. If it does not exist, the session starts at the first
   phase (`scope`). If it exists, read `currentPhase` and continue from there. Either way, hand off
   to the matching [`phase-prompts/<phase>.md`](../../phase-prompts) for what to actually
   call next — this skill's job ends at knowing which phase prompt to load, not doing that phase's
   work itself. In the `scope` phase that includes taking a requirement the operator drops, or that
   `qa.scope` reports as `orphaned`, out of scope with `qa.scope_set` — only on the operator's say-so.
   If every phase's gate in `.qa/state.json` is already `satisfied`, do not stop with
   just that status: call `qa.status` and relay its `nextActions` the same way a gate approval
   would (see [`hub/HUB.md`](../../hub/HUB.md#announcing-what-comes-next)). Calling it at the
   start of a resumed session is also the quickest way to tell the operator where they left off.

## When the `playwright-test` check fails

`qa.doctor` fails this check when a testing type that generates specs is in scope and the project has no
`@playwright/test`, so no generated spec could be typechecked or run. Show the check's `remediation`, which
names the install command, and stop at step 2.

<!-- host: claude-code -->

Once the operator agrees, run that command in the project root yourself, then call `qa.doctor` again.

<!-- host: codex -->

The Codex sandbox has no network, so `npm install` cannot run there: give the operator the command to run in
their own terminal, and call `qa.doctor` again when they say it is done. Never retry with `--cache`, an
`.npm-cache` directory or any other cache path inside the project.

<!-- /host -->

## First-time setup

Runs only when step 1 found no `.qa/`. The operator never needs a terminal.

1. Call `qa.init` with any placeholder answers and **no** `confirmedRoot` to get the `projectRoot` it
   would use (nothing is written). If it refuses because `.qa/` already exists in a parent
   directory, relay its message and stop: that is another project.
2. State `projectRoot` to the operator and ask them to confirm it. If it is wrong, stop and tell
   them to restart the session from the right directory.
3. Ask each question through the host's question UI, one at a time: Web E2E, API, accessibility and
   security testing, each `in-scope`, `out-of-scope` or `undecided` (defer). Then ask for the
   optional source path of the application under test and, when API is `in-scope`, the API contract
   source (a file, a URL, `discover` or `synthesize`).
   When accessibility is `in-scope`, also ask for the WCAG version (2.0, 2.1 or 2.2; suggest 2.1), the
   conformance level (A, AA or AAA; suggest AA, which includes A) and whether axe best-practice rules
   should run (suggest no), and pass them as `a11y`.
   Also ask which UI component library the application uses (`none`, `kendo-jquery` or
   `kendo-angular`; suggest `none`) and pass it as `componentLibrary`.
4. Call `qa.init` again with the literal answers and `confirmedRoot` set to `projectRoot`.
5. Offer to add an environment (`qa.config_add`, `kind: environment`: name, base URL, allowlist) and
   an identity (`kind: identity`). For an identity ask only for the `QA_*` variable **name** and tell
   the operator to set its value in their own shell, and give them the host's note from
   [Passing an identity's variable to the engine](#passing-an-identitys-variable-to-the-engine);
   never ask for, accept or repeat a password or token.
6. Continue with step 2 of the sequence (`qa.doctor`).

## Passing an identity's variable to the engine

<!-- host: claude-code -->

The engine inherits the environment of the session, so the variable only has to be set in the shell
that started Claude Code. Never persist the value (a user-level environment, a profile file).

<!-- host: codex -->

Codex does not hand its own environment to the engine: only `env` and the names listed in `env_vars`
of the engine's `[mcp_servers.<name>]` table in `config.toml` reach it. Tell the operator to add the
variable **name** to that `env_vars` list, set the value in their own shell, and restart Codex from that
shell. Never advise persisting the value (a user-level environment, a profile file), and never write
the value into `config.toml`. Call `qa.doctor` again afterwards; it reports whether the variable is set.

<!-- /host -->

## What this skill does not do

- It does not re-implement gate approval, phase ordering or evidence rules — those are state-machine
  behavior the engine enforces (AGENTS.md 12.1); this skill only reads their current state.
- It does not perform exploration or case-design work itself. Once the phase is known, dispatch to
  the skill or phase prompt that owns that work.
- It never answers a scope question on the operator's behalf, and it never writes `.qa/` by hand:
  every write goes through `qa.init`, `qa.config_set` or `qa.config_add`.
