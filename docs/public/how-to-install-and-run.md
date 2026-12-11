# How to install and run QA-AI-STLC

This guide takes you from nothing to a first `qa explore` against a running application. It covers
three ways to use the framework and a way to try it without any application of your own.

| You want to...                                       | Use                                                          |
| ---------------------------------------------------- | ------------------------------------------------------------ |
| Work with an agent (skills drive the engine for you) | [Claude Code plugin](#option-a-claude-code-plugin)           |
| Work with an agent in Codex                          | [Codex plugin](#codex-plugin)                                |
| Run the engine from a shell or CI, with no agent     | [CLI](#option-b-the-cli-for-a-shell-or-ci)                   |
| Use the engine from another MCP-capable agent host   | [Local MCP server](#option-c-the-local-mcp-server)           |
| Try it first, or work on the framework itself        | [Demo app and building from source](#try-it-on-the-demo-app) |

The framework runs entirely on your machine. It makes no model calls, needs no API key and talks to
no hosted service; the model comes from your agent host and your own subscription. Read the
[responsibility boundary](../../README.md#responsibility-boundary) before pointing it at an
environment.

## Prerequisites

- **Node.js 22.12 or newer** (the repository's CI uses Node 24). Check with `node --version`.
  npm ships with Node.
- **A browser binary for Playwright.** The engine drives Chromium only, and `qa doctor` checks only it.
  The binaries are not bundled with the packages; see [Install browsers](#install-browsers).
- **A running application you are allowed to test.** Use a non-production environment. Safe mode is
  on by default (no form submission, no non-`GET` requests), but you stay responsible for the
  data and systems you point it at.
- **Claude Code** for Option A, or **Codex** for the [Codex plugin](#codex-plugin).

Windows, macOS and Linux are supported. The shell snippets below use `sh` syntax; on PowerShell,
replace a trailing `\` with a backtick and set variables with `$env:NAME = 'value'`.

## Option A: Claude Code plugin

This repository is itself a Claude Code marketplace, so there is nothing to clone.

```sh
claude plugin marketplace add Klim-101/QA-AI-STLC
claude plugin install qa-ai-stlc@qa-ai-stlc
```

The plugin brings thirteen skills (`qa-start`, `qa-explore`, `qa-design-cases`, `qa-execute`,
`qa-generate-tests`, `qa-report`, `qa-rca`, `qa-security`, `qa-regression`, `qa-metrics`, `qa-api`, `qa-accessibility`, `qa-triage`), a hook that blocks hand edits under `.qa/`, and a local
MCP server that it launches through `npx -y @qa-ai-stlc/mcp-server@<pinned version>`. The first
launch downloads that package, so it needs network access to npm, and on a slow connection it can outlast the
30 seconds Claude Code waits for a server to connect (`/mcp` then shows the server as failed). Warm the cache first
with `npx -y @qa-ai-stlc/mcp-server@<pinned version> --version`, then restart Claude Code.

Set any secret the identity needs (see [Describe the application](#2-describe-the-application)) in
the shell **before** you start `claude`: the MCP server inherits the environment of the process that
launched it. Then, in the project you want to test, open Claude Code and say:

> set up QA-AI-STLC for this repo

The `qa-start` skill states the project root it will use, asks whether Web E2E, API, accessibility
and security testing are in scope, writes `.qa/config.yaml` through the engine, offers to add an
environment and an identity, and runs `qa.doctor`. No terminal command is needed.

From there, ask for what you want in plain words and the matching skill takes over:

| Say something like                                | Skill               |
| ------------------------------------------------- | ------------------- |
| "explore the app", "update the registry"          | `qa-explore`        |
| "design test cases for the checkout flow"         | `qa-design-cases`   |
| "execute the login case"                          | `qa-execute`        |
| "generate the test for the login case"            | `qa-generate-tests` |
| "what's the status of the last run"               | `qa-report`         |
| "do a root cause analysis for defect login-error" | `qa-rca`            |
| "run a security audit on staging"                 | `qa-security`       |
| "which cases make up the regression pack"         | `qa-regression`     |
| "how did the agent run go"                        | `qa-metrics`        |
| "check the API against its contract"              | `qa-api`            |
| "check the app for accessibility problems"        | `qa-accessibility`  |
| "triage the last run"                             | `qa-triage`         |

Phase order and approvals are enforced by the engine, not by the skills, so the agent cannot skip a
gate. Do not ask the agent to edit files under `.qa/`; the plugin's hook blocks it on purpose. You
give the approvals yourself.

To confirm the setup, run `/plugin` (qa-ai-stlc enabled) and `/mcp` (server `qa-ai-stlc` connected)
inside Claude Code, then say "call qa.status". It should return the gates and the next action, the
same as `npx qa status`. If the server does not connect, see [Troubleshooting](#troubleshooting).

### Updating the plugin

Close every Claude Code window first; a running session does not pick up a new plugin. Then:

```sh
claude plugin marketplace update qa-ai-stlc
claude plugin update qa-ai-stlc@qa-ai-stlc
claude plugin list --json
```

In the list, `qa-ai-stlc` shows the new version and its `mcpServers` entry launches
`npx -y @qa-ai-stlc/mcp-server@<same version>`. If the version is stale, run
`claude plugin marketplace remove qa-ai-stlc` and add and install it again as above. If you also use
the CLI in the project, keep it on the same version (see [Versions must match](#versions-must-match)).

## Codex plugin

This repository is also a Codex marketplace. The plugin brings the same thirteen skills; unlike the
Claude Code plugin it does not start the engine, so you register the MCP server once yourself.

```sh
codex plugin marketplace add Klim-101/QA-AI-STLC
codex plugin add qa-ai-stlc@qa-ai-stlc
codex mcp add qa-ai-stlc --env QA_EXPECTED_ENGINE_VERSION=<version> -- npx -y @qa-ai-stlc/mcp-server@<version>
```

Use the plugin's own version for `<version>` (`codex plugin list` shows it); the exact line is also in
the plugin's README. Codex starts the server in the directory of your session, so open Codex in the
project you want to test. To act on another directory, set `QA_PROJECT_ROOT` to its absolute path.

Codex does not pass its own environment to the server: list the name of each identity variable in
`env_vars` of the server's `[mcp_servers.qa-ai-stlc]` table in `config.toml`, set the value in your own
shell and start Codex from that shell. Then say "set up QA-AI-STLC for this repo", as in Option A.

To update, run `codex plugin marketplace upgrade qa-ai-stlc`, then `codex plugin add` again, and
re-register the server at the new version. Install through the Codex CLI is verified on Windows; the
Codex desktop app is not verified yet.

## Option B: the CLI, for a shell or CI

Work in the directory that should own the `.qa/` folder, usually next to the application's own
repository or in a separate test project.

```sh
mkdir my-app-qa && cd my-app-qa
npm init -y
npm install --save-dev --save-exact @qa-ai-stlc/cli
npx qa --version
```

Install the CLI into the project before you call `npx qa`. Without a local install, `npx` downloads
an unrelated package named `qa`. If `npx qa` misbehaves, check that `node_modules/.bin/qa` (`qa.cmd`
on Windows) exists. `npx @qa-ai-stlc/cli <command>` also works without installing, but downloads the
package on every call. The examples below use `npx qa`.

### Versions must match

The CLI, the plugin and the MCP server it launches must be on the same version. The plugin pins the
MCP server to its own version and tells it which engine version to expect; a mismatch shows up as an
MCP server start-up error that names both versions. Compare `npx qa --version` with the plugin
version from `claude plugin list --json`, bring the lagging one up to date and restart Claude Code.

### Install browsers

```sh
npx qa doctor --fix
```

`qa doctor` checks Node, installed browsers, identities and environment reachability. With `--fix`
it installs missing browsers through Playwright's own installer. Running Playwright's installer
yourself works too: `npx playwright install chromium`.

### 1. Initialise the project

`qa init` has no interactive prompts. Each of Web E2E, API, accessibility and security testing must
be given as `in-scope` or `out-of-scope`:

```sh
npx qa init --e2e in-scope --api out-of-scope --a11y out-of-scope --security out-of-scope
```

Without those flags the command fails with `INIT_SCOPE_UNDECIDED`. To decide later, pass
`--defer-scope` and change a decision afterwards with `npx qa config set testing.<type> <value>`.

Some in-scope choices need an extra flag in the same call:

- `--api in-scope` requires `--api-source <path-or-url | discover | synthesize>`.
- Code-assisted security checks, or an API contract kept as a local file, need
  `--source-path <relative path to the application's checkout>`.
- `--a11y in-scope` accepts `--a11y-wcag-version` (2.0, 2.1 or 2.2) and `--a11y-level` (A, AA or
  AAA). The default is WCAG 2.1 AA.
- `--component-library` (`none`, `kendo-jquery` or `kendo-angular`) records the UI library of the
  application under test.

Everything the framework creates lives in `.qa/`, plus a generated locator module in
`tests/qa/locators.ts`. Commit `.qa/config.yaml`; `qa init` already git-ignores the local layer.

### 2. Describe the application

An environment names the application and the hosts the engine may reach. An identity is a way of
signing in:

```sh
npx qa config add environment staging \
  --base-url https://staging.example.com/dashboard --allowlist staging.example.com

npx qa config add identity admin \
  --auth storage-state --secret QA_ADMIN_PASSWORD \
  --login-url https://staging.example.com/login --username admin@example.com
```

`--secret` is the **name** of an environment variable, never the password. Set the value yourself,
in the shell that runs the command:

```sh
export QA_ADMIN_PASSWORD='...'          # PowerShell: $env:QA_ADMIN_PASSWORD = '...'
```

Both commands validate against the schema before writing, and refuse to overwrite an existing name
unless you pass `--force`. Use `--auth cdp-attach` instead to reuse an already signed-in browser
session.

Check that everything resolves:

```sh
npx qa doctor
```

Expect a `PASS` line for the browser, the identity and the environment. Export the identity's secret
variable first, or the identity check fails.

If scripted sign-in cannot find your login form, set `selectors` (for example `submit`) on the
identity in `.qa/config.yaml`. If the application marks test ids with an attribute other than
`data-testid`, set `selectors.testIdAttribute`. Both are checked against the schema on the next
command.

### 3. Explore, then build on the registry

```sh
npx qa explore --environment staging --identity admin
```

This crawls the application, synthesises locators and writes `selectors/registry.json`. The output
reports how many elements were added, how many have no locator candidate, and how many non-`GET`
requests safe mode blocked. Add `--json` to any command for machine-readable output.

Later runs of the same command refresh the registry. To check that stored selectors still resolve on
the live page, without re-crawling:

```sh
npx qa explore --environment staging --identity admin --verify
```

It exits non-zero when a selector has degraded, so it works as a CI gate.

If the crawl misses pages, start it from the pages you name, and let it click navigation-only
buttons (outside forms, each in a throwaway context under safe mode):

```sh
npx qa explore --environment staging --identity admin --url /reports --url /settings
npx qa explore --environment staging --identity admin --probe-navigation
npx qa explore --environment staging --identity admin --expand-collapsed
```

For an element no crawl reaches, `npx qa explore --pick <url> --identity admin` opens a browser,
already signed in, and records the element you click. Run it in an ordinary terminal; it needs a
human. A click on a control is captured, not passed to the page, so to open a collapsed panel or menu
first switch **Browse** on in the toolbar, click it, switch Browse off and then click the element to
capture. The session blocks every write and every request off the environment's allowlist, whichever
mode it is in, and refuses a page that is not on that allowlist.

A typical path after exploring:

```sh
npx qa scope --from file --path requirements.md      # requirements, one "## Heading" each
npx qa scope set out-of-scope <requirement-id>       # optional: drop a requirement from the scope
npx qa cases add --path cases/login.json             # a case linked to a real requirement
npx qa approve scope --artifact artifacts/scope.json --approved-by <your name>
npx qa validate                                      # recomputes every gate from the ledger
npx qa cases render <case-id>                        # a readable Markdown copy of one case
npx qa run --spec tests/login.playwright-spec.ts --test-type e2e --environment staging [--identity <name>] [--workers <n>] [--timeout-ms <ms>]
npx qa report                                        # run summary and traceability matrix
npx qa validate --run                                # also re-checks every result's evidence
npx qa status                                        # names what to do next
```

Specs for pages behind sign-in need no credential. Name the identity an environment signs in as
(`environments.<name>.identity` in `.qa/config.yaml`, which must be one of your `identities`);
`qa run` and spec verification then start the browser already signed in as it, and `--identity <name>`
(or `identity` on the MCP tools) picks another one for a single run. The run record and the run
summary name the identity used; the session itself is kept only for the run and never written to a
report, log or artifact. If the sign-in fails, the run stops with `RUN_SIGN_IN_FAILED` and a
remediation instead of running your specs against the login page. A `cdp-attach` identity cannot be
used for a run; give the environment a `storage-state` identity.

Registering any case reopens the `cases` gate, and you approve it again. To turn API testing on
after `init`, run `npx qa config set testing.api in-scope --api-source <path-or-url>`.

Designing cases with a model, proving them live and generating specs are agent work (Option A or
C). The CLI covers the deterministic parts. For a complete CI recipe, see [CI usage](ci-usage.md).

### Security audit, on demand

A security audit is never part of the pipeline. It needs `testing.security` set to `in-scope` (`npx qa
config set testing.security in-scope`) and an authorization you approve first: a JSON file naming the
environment, the checks, the identities, what is prohibited and the request budget (the
`qa-security` skill drafts one for you).

```sh
npx qa security authorize --path security/authorization.json   # validated against the configuration
npx qa security approve --approved-by <your name>              # your consent, bound to this exact content
npx qa security audit                                          # non-destructive checks, findings as defect drafts
```

Each command fails with a coded error while security testing is not in scope, and the audit refuses to
start without an approval of the current authorization. Editing the authorization or the environment
afterwards withdraws it. The audit exits non-zero when it found something or stopped early (`partial`
is not a clean result); the findings are defect drafts you accept with `npx qa defect accept`.

### Triage, review, regression and metrics

These commands read or register what the spokes of the agent layer produce. The agent does the
reasoning; the engine checks the result and refuses what it cannot support.

```sh
npx qa triage add --path triage.json         # classify every failure of a run: product bug, flaky, stale selector, environment, uncertain
npx qa review add --path review.json         # an independent review of a generated spec, bound to its exact content
npx qa spec check --spec tests/login.playwright-spec.ts --test-type e2e --environment staging
npx qa regression plan --max-tier regression # smoke, critical-path, regression or extended; a pack takes every tier up to the one named
npx qa metrics [--run <run-id>]              # how a run of the agent layer was carried out
```

- `qa spec check` runs a spec and says what each test did without recording a run, so it changes
  neither `qa report` nor the history that flaky detection and triage read.
- `qa regression plan` lists the approved cases that are in the pack and, for every case left out,
  why (`not-approved`, `no-tier`, `tier-above-threshold`, `flaky`). Each case in is routed to its
  verified generated spec or to live execution, with the reason there is no spec.
- A defect draft that names its source failure (`source: { runId, resultId }`) is accepted only when
  the triage called that failure a product bug and the draft cites evidence the triage cited.
  Accepting the draft stays your step.
- `qa metrics` reports tasks, attempts, retries, time and parallelism read from the spoke store. It
  has no token count or cost: the engine reads no host transcript.

`agents` in `.qa/config.yaml` sets the budgets the engine enforces when a spoke is dispatched
(`parallelism`, `retries`, `spokeTimeoutSeconds`) and `agents.models` routes each spoke to a model.
`npx qa agents generate` writes one Claude Code subagent per spoke into `.claude/agents/`; it
rewrites only files it generated. Other hosts ignore the model setting.

### Configuration layers

`.qa/config.yaml` is committed. An optional `.qa/config.local.yaml` (or the file named by
`QA_CONFIG_LOCAL`) lets one machine point at its own server, identity or source checkout. Only
`environments`, `identities`, `source` and `agents` can be set locally. If the local layer widens an
allowlist, every command prints a warning naming what changed. `npx qa config show --explain`
prints the effective configuration and where each value came from. See
[Configuring and exploring](configuring-and-exploring.md) for the details and for recipes for
applications that do not fit the defaults.

## Option C: the local MCP server

Any agent host that can launch a local stdio MCP server can drive the same engine the CLI uses:

```sh
npx -y @qa-ai-stlc/mcp-server
```

The binary is `qa-mcp-server`. It listens on stdio only: no port, no Docker, no process that
outlives the session. Register it in your host as a stdio server with command `npx` and arguments
`-y @qa-ai-stlc/mcp-server`; see your host's documentation for where that configuration lives. Each
engine operation is one `qa.*` tool, for example `qa.doctor`, `qa.explore`, `qa.scope` and
`qa.run`; the spoke tools include `qa.triage_input`, `qa.review_input`, `qa.spec_check`,
`qa.regression_plan` and `qa.run_metrics`.

Skills are only packaged for Claude Code today. With another host you get the tools but not the
skills that tell the agent how to use them.

## Try it on the demo app

[`examples/demo-app`](../../examples/demo-app) is a small task tracker with catalogued bugs, used to
validate the explorer and runners. It needs the repository, so this is also the path for working on
the framework itself.

```sh
git clone https://github.com/Klim-101/QA-AI-STLC.git
cd QA-AI-STLC
npm ci
npm run build
npm run demo
```

The app listens on `http://localhost:4310` (override with `DEMO_APP_PORT`). Sign in with
`admin@example.com` / `admin123` or `employee@example.com` / `employee123`.

In a second terminal, in a **separate empty directory** (not inside the checkout), run the built CLI
straight from the clone. Replace `<clone>` with the path of the repository:

```sh
node <clone>/packages/cli/dist/bin/qa.js init \
  --e2e in-scope --api out-of-scope --a11y out-of-scope --security out-of-scope
node <clone>/packages/cli/dist/bin/qa.js doctor --fix
node <clone>/packages/cli/dist/bin/qa.js config add environment demo \
  --base-url http://localhost:4310 --allowlist localhost
node <clone>/packages/cli/dist/bin/qa.js config add identity admin \
  --auth storage-state --secret QA_DEMO_ADMIN_PASSWORD \
  --login-url http://localhost:4310/login --username admin@example.com
export QA_DEMO_ADMIN_PASSWORD='admin123'
node <clone>/packages/cli/dist/bin/qa.js explore --environment demo --identity admin
```

You should see a line like `Wrote selectors/registry.json: 78 element(s) ...`. The demo's sign-in
credentials are published and fake; never reuse this pattern for real secrets.

### Working on the framework

Contributors run the full local gate before a pull request:

```sh
npm ci
npm run lint
npm run typecheck
npm run test
npm run build
npm run lint:generated
npm run licenses:check
```

`npm run generate` rebuilds the Claude Code plugin and the rules under `adapters/` and
`.claude/rules/`; those trees are generated, never edited by hand. Branch, commit and pull request
rules are in [CONTRIBUTING.md](../../CONTRIBUTING.md).

## Troubleshooting

| Symptom                                                                                                   | Likely cause and fix                                                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `INIT_SCOPE_UNDECIDED`                                                                                    | `qa init` needs all four scope flags. Pass `in-scope` or `out-of-scope` for each, or add `--defer-scope`.                                                                                                                                                                                                                                                    |
| `qa doctor` reports a browser as not installed                                                            | Run `npx qa doctor --fix` or `npx playwright install chromium`.                                                                                                                                                                                                                                                                                              |
| `qa doctor` reports an environment as unreachable                                                         | Start the application, check the URL, and connect to your VPN first if the environment is behind one.                                                                                                                                                                                                                                                        |
| Identity check fails on a missing secret                                                                  | The variable named by `--secret` is not set in the shell that runs the command. Set it, then re-run.                                                                                                                                                                                                                                                         |
| `page.fill` times out on the login form                                                                   | The sign-in form does not match the engine's default selectors. Use pick mode (`qa explore --pick <login-url>`) to find them, then add them as `selectors` on the identity in `.qa/config.yaml`.                                                                                                                                                             |
| An application never gets past its sign-in page                                                           | It may open its session with a `POST`, which safe mode blocks. See [Applications that open their session with a POST](configuring-and-exploring.md#applications-that-open-their-session-with-a-post).                                                                                                                                                        |
| The self-signed certificate of a test server is rejected                                                  | The target needs a certificate the operating system and Node already trust.                                                                                                                                                                                                                                                                                  |
| The plugin and the CLI report different versions, or the MCP server fails at start-up naming two versions | See [Versions must match](#versions-must-match). Update the lagging one and restart Claude Code.                                                                                                                                                                                                                                                             |
| The plugin's MCP server does not connect or times out                                                     | The first launch downloads `@qa-ai-stlc/mcp-server` through `npx`. Check network access to npm, then run `npx -y @qa-ai-stlc/mcp-server@<pinned version> --version` once by hand to warm the cache (Claude Code gives a server about 30 seconds to connect, and the download alone can exceed it). The server needs about five seconds to start once cached. |
| `Cannot find module` after changing code in a workspace                                                   | A direct `vitest` or `tsc` run skips the dependency build. Use the `npm run` scripts, or `npm run build --workspace <package>` first.                                                                                                                                                                                                                        |

Check the [roadmap](ROADMAP.md) for what is delivered and what is still open. A bug or a missing
step in this guide belongs in an [issue](https://github.com/Klim-101/QA-AI-STLC/issues/new/choose);
remove secrets, tokens, internal hostnames and personal data from anything you attach.
