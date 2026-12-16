# @qa-ai-stlc/explorer

## 1.16.1

### Patch Changes

- @qa-ai-stlc/core@1.16.1
  - @qa-ai-stlc/schemas@1.16.1

## 1.16.0

### Patch Changes

- Updated dependencies [3eb5b39]
- Updated dependencies [635a1c3]
- Updated dependencies [815f82b]
- Updated dependencies [429af34]
- Updated dependencies [712d997]
- Updated dependencies [e7b099f]
- Updated dependencies [a0bce8a]
  - @qa-ai-stlc/schemas@1.16.0
  - @qa-ai-stlc/core@1.16.0

## 1.15.0

### Patch Changes

- Updated dependencies [4ee39ea]
  - @qa-ai-stlc/core@1.15.0
  - @qa-ai-stlc/schemas@1.15.0

## 1.14.2

### Patch Changes

- Updated dependencies [6e36036]
  - @qa-ai-stlc/core@1.14.2
  - @qa-ai-stlc/schemas@1.14.2

## 1.14.1

### Patch Changes

- aad36b5: Exploration no longer registers a form control (a select, a textarea or a text input) with a `getByText` locator. Such a locator matched a heading or label carrying the same word and still passed the uniqueness check, so a spec that sorted a catalog failed on a heading instead of the dropdown. A select or textarea is also no longer named by its option text or value.
- Updated dependencies [29bc53b]
- Updated dependencies [483a711]
  - @qa-ai-stlc/core@1.14.1
  - @qa-ai-stlc/schemas@1.14.1

## 1.14.0

### Patch Changes

- caf298b: Make `qa explore` and `qa explore --verify` faster: the sign-in, crawl, page analysis and scoring steps of one run now share a single Chromium instead of starting one each, and the stability check counts candidates in small concurrent batches instead of one at a time. Every step still opens browser contexts of its own, so sessions stay isolated. `@qa-ai-stlc/core` exports `createSharedBrowserLauncher`.
- 1c125bd: Export an element promoted during an interactive session from `tests/qa/locators.ts` without a new crawl: `qa.registry_execute_register` now regenerates the locator module and reports the element's `locator` (the export name, or why it is skipped), and `qa.generation_spoke_input` brings the module in line with the registry before reading it. `qa-execute` and `qa-generate-tests` guidance updated.
- Updated dependencies [1d566ab]
- Updated dependencies [7e5b155]
- Updated dependencies [256380c]
- Updated dependencies [caf298b]
- Updated dependencies [14cadbb]
- Updated dependencies [3026937]
  - @qa-ai-stlc/core@1.14.0
  - @qa-ai-stlc/schemas@1.14.0

## 1.13.0

### Minor Changes

- ad5e756: An element id no longer contains the origin of its page: it is made from the environment's name and the page's path. The same environment served on another port, for example through a local configuration file, now gets the same ids, so the registry, the locator module and the generation stamps stop differing between machines. Elements already in the registry are re-keyed, with their names and history, the next time their environment is explored. The locator module and the generation stamps change once, in that run.
- b1c61d1: An environment can pin the language of its browser contexts with `locale`, a BCP 47 tag such as `en-US`. Exploring, picking, the interactive browser session, signing in, and running or verifying a generated spec all use it, so the text of the application, and with it element names and text locators, no longer depends on the machine running the engine. Set it with `qa config add environment --locale <tag>` or the `locale` input of `qa.config_add`; an invalid tag is rejected. Leaving it out keeps today's behavior: the machine's own language applies, so existing projects are unchanged. The security audit's sign-in still uses the machine's language.

### Patch Changes

- 9f40a76: A scripted sign-in now checks its login page against the environment allowlist on every path. Before, only `qa run` and the security audit did, so exploring or opening a browser session could send an identity's password to a page outside the allowlist.
- f114d37: `qa explore --expand-collapsed` hands the next page the browser state its page had when it finished loading, before any panel was opened. Before, it handed over the state after the clicks, so something a click stored in the browser reached the following pages.
- 4a5d087: Element names derived from an accessible name keep accented and non-Latin letters. A Latin accent folds into its base letter ("Iniciar sesión" gives `iniciarSesion`), and a name in another script such as Cyrillic keeps its letters instead of losing them. A name already stored in a registry is not renamed, because generated code references it; only elements registered from now on get the new rule.
- df9e6bf: `qa explore --verify` reloads a page and resizes its viewport once per page instead of once per stored element, as building the registry already did. A page with many elements no longer takes a reload for each of them to verify.
- Updated dependencies [ad5e756]
- Updated dependencies [b1c61d1]
- Updated dependencies [5cc4ac7]
- Updated dependencies [626f41c]
- Updated dependencies [9f40a76]
  - @qa-ai-stlc/core@1.13.0
  - @qa-ai-stlc/schemas@1.13.0

## 1.12.1

### Patch Changes

- eecace0: An allowlist entry may now name a port (ADR-0019). `localhost:8091` admits that host on exactly that port; a bare `localhost` still admits it on the port of `baseUrl` only. Before, an application served from one port that read its data from an API on another (an interface on `:4200`, its API on `:8091`) was explored without its data, because every call to the API was blocked and no setting could allow it. List both entries, `[localhost, localhost:8091]`: a port entry does not admit the port of `baseUrl` on its own, and the scheme of `baseUrl` still applies to every entry. One function now decides for the browser, the HTTP tools, the runners and the explorer, and the explorer's crawl filter and the cookie check read the host of an entry. The explore report names the entry that would admit a blocked port (`host:port`). The operator adds a port entry in `config.yaml` or with `qa config add environment`; `qa.config_add` refuses one with `CONFIG_ALLOWLIST_PORT_NOT_SETTABLE`, and an entry that only the local layer adds is reported as a relaxation. An entry with a path or a scheme is still rejected.
- 06816a0: `qa explore` and `qa.browser_close` now say why safe mode blocked a request. The summary used to count every blocked request as `non-GET`, so a plain `GET` to an API on another port (an allowlisted host on a different port) was reported as a mutation and the hint pointed at `safeNonGetRequests`, which cannot help. Each blocked request now carries a reason: `method` (not a `GET`), or `host`, `scheme` or `port` (it left the environment's allowlist or `baseUrl`). `qa explore` prints a line per reason and a separate list with a hint that fits it: only a blocked method points at `safeNonGetRequests`; a blocked origin points at the allowlist and `baseUrl`. `qa.explore` returns `blockedRequestCounts` (complete, unlike the capped listing) and a `reason` on each blocked entry; `qa.browser_close` returns a `reason` on each blocked request and `blockedCounts`. A request off the allowlist is reported by its origin whatever its method. Pick mode now sums the complete counts instead of the capped listing. The `qa-explore` skill reads the reason before advising.
- d535bda: Exploring a second environment no longer disturbs the first one's elements (ADR-0020). The project has one selector registry and one API surface however many environments it lists, and a crawl of the second used to report the first environment's elements as `removed` and to mark them deprecated, which also made `--verify` skip them. A registry element and an endpoint now name their environment (an optional field, so existing files stay valid and need no migration). A run replaces, deprecates, renames, verifies and counts only the elements of its own environment, leaves the others as they were, and says how many it left (`otherEnvironmentElementCount`, and a line in the explore summary). An element stored without an environment is read as belonging to the environment whose address rules admit its page, or to every environment when it has no page, and is claimed as it is explored again. No name of an element left alone is given to a new one, so the single locator module keeps unique function names. Generation and generated-spec verification offer only the elements of the spec's environment, `qa api-diff` compares the contract with the endpoints of its environment, and an element registered from a browser session is recorded under the session's environment. A call to `qa.generation_spoke_input` for an `e2e` case now has to name the environment when the project has more than one, as it already did for an `api` case.
- Updated dependencies [eecace0]
- Updated dependencies [06816a0]
- Updated dependencies [54311ad]
- Updated dependencies [1d82f20]
- Updated dependencies [d535bda]
- Updated dependencies [4dc2110]
  - @qa-ai-stlc/schemas@1.12.1
  - @qa-ai-stlc/core@1.12.1

## 1.12.0

### Patch Changes

- 7394fac: `qa explore --expand-collapsed` no longer ends on the sign-in page behind an application whose session token is used once. Each page is read in a context of its own, and every context started from the state the sign-in produced, so an application that hands out the next token on use accepted it for the first page and sent every later one to the sign-in page, which was then read as if it were the page asked for. A context now starts from the state the previous one ended with. A page that still ends on the identity's sign-in page stops the exploration with `EXPLORE_SIGNED_OUT`, naming the page, before anything is written.
- 7fb6c83: Spokes dispatched in parallel on Claude Code no longer lose each other's writes. The store has `withLock`, a lock under `.qa/locks/` that waits for the holder and takes over one left by a process that died (`STORE_LOCK_TIMEOUT` after 30 seconds). The manifest, the case indexes, the selector registry and a run's spoke records are written under it, so parallel registrations, case designs, explorations and dispatches (`SPOKE_PARALLELISM_EXCEEDED` is now exact under concurrency) all survive. Files are saved whole through a temporary file and a rename, so a reader never sees half of one. `persistExploreResult` reads the registry it merges into inside the lock, and no longer takes it as an argument. The hub definition says when it may dispatch spokes in parallel.
- 40cbef8: `qa validate` no longer reports a registered generated spec as tampered. A manifest entry can name the tree its path is relative to (`root`, `project` for a generated spec and the locator module, absent for `.qa/`), and the sweep looks for the file there. An entry registered before `root` existed is looked for under `.qa/` first, then in the project, so manifests already on disk keep working; an edited or deleted spec is still reported.
- Updated dependencies [0d13f55]
- Updated dependencies [7a61e80]
- Updated dependencies [d93192f]
- Updated dependencies [7fb6c83]
- Updated dependencies [62bc410]
- Updated dependencies [dd86e85]
- Updated dependencies [0f640f2]
- Updated dependencies [d75a9a5]
- Updated dependencies [e45a829]
- Updated dependencies [ea67629]
- Updated dependencies [3d51e7e]
- Updated dependencies [31e0dca]
- Updated dependencies [7a61e80]
- Updated dependencies [4b76336]
- Updated dependencies [00fe126]
- Updated dependencies [1a5e8e2]
- Updated dependencies [40cbef8]
  - @qa-ai-stlc/schemas@1.12.0
  - @qa-ai-stlc/core@1.12.0

## 1.11.0

### Patch Changes

- b67fcb5: The locator module derives every function name from the registered name instead of using it as written. A name that is a label ("Last GW ID", "Save & Close", "1st column", non-ASCII text, a reserved word) becomes a valid camelCase identifier, falling back to the element kind when nothing usable is left, and two labels that resolve to one name get a numeric suffix. A name that is already a valid identifier is kept unchanged.
- Updated dependencies [ff04ffd]
- Updated dependencies [c874bfb]
- Updated dependencies [2087fda]
- Updated dependencies [a55b57f]
  - @qa-ai-stlc/schemas@1.11.0
  - @qa-ai-stlc/core@1.11.0

## 1.10.0

### Minor Changes

- c0e163c: Explore can now register what a page keeps out of sight or does not mark as interactive. `qa explore --expand-collapsed` (MCP `expandCollapsed`) opens each page's collapsed panels (`aria-expanded="false"` controls that are not links, submit buttons or pop-up triggers, plus a component library profile's own selectors) in a throwaway context under safe mode, and registers the filter inputs that appear; the report gives `expandedPanelCount`. Scoring and `--verify` reopen the panels after each reload, so those controls resolve. Elements that carry the configured test id and look operable (a sortable header, a status chip) are registered with the new kind `element`, and the Kendo UI for Angular profile registers a grid header cell under its title. `--probe-navigation` also clicks `role="button"` elements; a bare `div`, an anchor without `href` and a button inside a form are still skipped.
- 5995057: Pick mode can now reach a control behind a collapsed panel. Its click capture swallows every click on an interactive element, so a toggle such as a "Search Details" button was recorded but never opened and the filter inputs inside it could not be picked. The toolbar has a **Browse** switch: while it is on, clicks go to the page and are not captured; switch it off and click the element to capture it. Because browsing lets a click act on the page, the pick-mode session now runs under safe mode's network rules: every non-GET request and every request off the environment allowlist is aborted (a `POST` the environment lists in `safeNonGetRequests` is let through), and the report lists what was blocked. `--pick <url>` refuses a page that is not on the allowlist of the resolved environment (`explorer.pick_mode.url_not_allowed`); with no environment, only the picked page's own host is allowed.

### Patch Changes

- b10a724: An element an agent added from a live session (`qa.registry_execute_register`) is no longer deprecated by the next `qa explore`. The crawl cannot see such elements (a collapsed panel, a header or chip that is not natively interactive), so missing one says nothing about it being gone; it used to be marked deprecated and then left out of `tests/qa/locators.ts`, so a spec could not import it. A crawl that misses a session-added element also no longer counts it as removed, and `qa explore --verify` now resolves the `execute` strategy instead of failing with `locator-strategy-unknown`. An element that is not found on a fresh page load (revealed only after an interaction) is reported as degraded.
- Updated dependencies [4810691]
- Updated dependencies [ad08f4a]
- Updated dependencies [c0e163c]
- Updated dependencies [5aab58c]
- Updated dependencies [d2ede91]
  - @qa-ai-stlc/core@1.10.0
  - @qa-ai-stlc/schemas@1.10.0

## 1.9.0

### Minor Changes

- afa3690: The generated locator module (`tests/qa/locators.ts`) is easier to use against a large application. Elements that share a locator (the rows of a repeated list) now have one function instead of numbered copies, and the generator reports which elements share it. Elements added during an interactive session (`execute` strategy) become `page.locator(...)` functions, named after their selector when they have no name, instead of being dropped. Every active registry element is now either an export, shared with one, or reported as skipped with a reason (`no-locator-candidate`, `no-name`). A data grid gets `<name>Row(page, rowText)` and `<name>Cell(page, rowText, columnName)` helpers. Names ignore a number or a letter plus digits (`V11102`) in favour of the next meaningful signal, and an element that is found again keeps the name it had, so specs that import it keep working.

### Patch Changes

- d75348b: `qa.generation_spoke_input` lists the locator functions the module really exports. Since elements with an identical locator share one function, the list built from registry names named functions that do not exist, and a spec importing one failed typecheck. The generated `tests/qa/locators.ts` now says above each function which elements it answers (`// elements: <id> <id>`), and the spoke input reads that. A module written by an older generator is refused with `GENERATION_LOCATOR_MODULE_OUTDATED`; re-run `qa explore` to regenerate it.
- Updated dependencies [b9e9efc]
- Updated dependencies [cd6d619]
- Updated dependencies [26818b4]
- Updated dependencies [d75348b]
- Updated dependencies [6cbe958]
- Updated dependencies [2c0a81f]
- Updated dependencies [48f9f7d]
- Updated dependencies [6e64902]
- Updated dependencies [edbb652]
- Updated dependencies [8a00424]
  - @qa-ai-stlc/core@1.9.0
  - @qa-ai-stlc/schemas@1.9.0

## 1.8.0

### Minor Changes

- 8e41570: The crawl can start from operator-given pages, not only `baseUrl`: `qa explore --url <url-or-path>` (repeatable) and the `startUrls` input of `qa.explore`. Each must be on the environment allowlist.
- 48e3c2f: The crawl finds single-page-application routes that have no `<a href>`: it reads `routerLink`, `ng-reflect-router-link` and `data-href` attributes and the URLs a page pushes through the History API. With `qa explore --probe-navigation` (`probeNavigation` on `qa.explore`) it also clicks buttons outside forms, each in a throwaway context under safe mode, and keeps the page a click led to (ADR-0015). The route map records how each route was found (`router-attribute`, `history-api`, `click-probe`).

### Patch Changes

- 6160291: `qa.browser_open` takes an optional `identity` and signs the interactive session in before the first navigation, so `qa-execute` can run a case on an application behind a login page. The result names the identity and never carries its session.
- 00d3d15: `qa explore --pick` brings the pick-mode toolbar back after a login redirect or any other navigation, and reports a closed window as `explorer.pick_mode.page_closed` instead of a raw Playwright error.
- Updated dependencies [585653b]
- Updated dependencies [6160291]
- Updated dependencies [b1d0516]
- Updated dependencies [c1f6ed4]
- Updated dependencies [e78749c]
- Updated dependencies [c0707e2]
- Updated dependencies [940b19d]
- Updated dependencies [48e3c2f]
- Updated dependencies [dafa6ab]
  - @qa-ai-stlc/core@1.8.0
  - @qa-ai-stlc/schemas@1.8.0

## 1.7.0

### Patch Changes

- Updated dependencies [f6dd64c]
- Updated dependencies [05ec635]
- Updated dependencies [597ec65]
- Updated dependencies [62612a1]
- Updated dependencies [2663897]
- Updated dependencies [3691ab0]
- Updated dependencies [3ef1938]
  - @qa-ai-stlc/core@1.7.0
  - @qa-ai-stlc/schemas@1.7.0

## 1.6.0

### Minor Changes

- c3967a9: Add `qa api-diff` (MCP `qa.api_diff`): compares the OpenAPI 3.x contract named by `api.source` (a project file, an allowlisted URL, or `discover`, which probes the well-known spec paths with GET requests only) with the endpoints the last `qa explore` observed, and writes `selectors/api-diff.json` with each discrepancy classified as matched, undocumented, method not documented or unobserved, stamped with the contract's SHA-256. Path parameter names are ignored when comparing, so `/tasks/{taskId}` matches the observed `/tasks/{id}`.
- 8cf3406: `qa.browser_snapshot` returns the page as a compact outline of its accessibility tree instead of only evidence ids. The outline is capped at 16000 characters, carries a short ref (`e1`, `e2`, ...) on every actionable node, and sits between untrusted-data markers; `truncated` and `omittedLineCount` report anything cut. The full tree is still registered as evidence. A screenshot is taken only with `screenshot: true`, so the result's `screenshot` field is now optional. `normalizeAccessibilityTree`, `truncateText`, `capArray` and the normalization limits moved from `@qa-ai-stlc/explorer` to `@qa-ai-stlc/core`.
- 953c27d: Add the component-library profile mechanism to the explorer. A profile selected by `ui.componentLibrary` is data: widget recognizers (a DOM signature, the widget kind and ARIA role, and the hidden native controls that only back the widget), generated-id patterns that locator synthesis rejects, and busy indicators the explorer waits out before reading a page. A recognized widget is registered on its visible wrapper as one element, with its widget kind, library and the popup it opens (read from `aria-controls`/`aria-owns`, since the popup is usually attached to `body`). No library profile ships yet; the Kendo profiles follow.
- cd183b0: Component library widgets can be driven at the widget level. The new tools `qa.browser_select_option` (an option by its visible text), `qa.browser_set_date`, `qa.browser_open_popup` and `qa.browser_close_popup` find the widget wrapper from the registry's selector, act, and check the widget's resulting state before registering the action as evidence; a widget that does not take the value fails with `BROWSER_WIDGET_VALUE_MISMATCH`, a list without the option with `BROWSER_WIDGET_OPTION_NOT_FOUND`, and a popup that does not follow with `BROWSER_WIDGET_POPUP_STATE`. The Kendo UI for jQuery and Angular profiles declare which of their widgets support which actions, and the generated `tests/qa/locators.ts` gains a matching helper per widget (`<name>SelectOption`, `<name>SetDate`, `<name>OpenPopup`, `<name>ClosePopup`) so a generated spec calls it instead of a click sequence. The evidence action types gain `select-option`, `set-date`, `open-popup` and `close-popup`.
- c7d5747: Data grids can be searched by content. `qa.browser_grid_find_row` finds the row with a given value under a column header and reads its cells; `qa.browser_grid_read_cell` returns one cell of that row. A grid with a pager is searched page by page (rewinding to its first page first), and a virtualized grid by scrolling it from the top, bounded by `maxSteps`. A value held by more than one rendered row is refused as `BROWSER_GRID_ROW_AMBIGUOUS` rather than guessed, a missing row is `BROWSER_GRID_ROW_NOT_FOUND`, and a missing header is `BROWSER_GRID_COLUMN_NOT_FOUND`. The Kendo UI for jQuery and Angular profiles declare their pager buttons and scroll container, and the evidence action types gain `grid-find-row` and `grid-read-cell`.
- 4f67672: Ship the Kendo UI for Angular component-library profile, selected with `ui.componentLibrary: kendo-angular`. DropDownList, ComboBox, MultiSelect, DatePicker, NumericTextBox, TabStrip, Window and Grid are registered once, on their `kendo-*` host element, with the inputs and buttons rendered inside it left out and the library's generated `k-` ids rejected. Also fixes a widget named by several `aria-labelledby` ids being split on the letter "s" instead of on whitespace, which left widgets whose label id contained an "s" unnamed.
- 6846012: Ship the Kendo UI for jQuery component-library profile, selected with `ui.componentLibrary: kendo-jquery`. DropDownList, ComboBox, MultiSelect, DatePicker, NumericTextBox, TabStrip, Window and Grid are registered once, on their visible wrapper, with the hidden native control and inner buttons left out, the library's GUID ids rejected, and the popup linked through `aria-controls`. A widget is named by its label rather than its text content, and a widget with no other stable locator is found through its popup id instead of its position.
- 210e92b: Add `@qa-ai-stlc/runner-api` and route `qa run --test-type api` (MCP `qa.run`) through it. Before any spec runs it loads the OpenAPI 3.x contract named by `api.source` and checks every case the spec declares: the case must be an `api` case listing the contract operations it exercises in the new optional `endpoints` field, and every one must exist in the contract, otherwise the run is rejected with `API_CASE_NOT_IN_CONTRACT` before a request is sent. The contract text is stored as `artifacts/api-contract.txt` and registered in the manifest. Contract loading and OpenAPI parsing move from the explorer into `@qa-ai-stlc/core` (`loadApiContract`), and contract URLs and discovery probes are now checked against the environment's scheme and port as well as its hostname.
- bea8a20: Add `safeNonGetRequests` to an environment (ADR-0014): named `POST` requests (exact path, written reason) that safe mode lets through in every safe-mode session, so an application that opens its session with a POST can be explored. `qa explore` and `qa.browser_close` list what was let through and what was blocked, by method and path; an entry only a local config layer adds is reported as a relaxation; `qa config add environment` takes `--allow-request` and `--allow-request-reason`, and no MCP tool can set the list.

### Patch Changes

- dc289ad: Fix `qa.browser_set_date` and the generated date helper on a Kendo UI for Angular segmented date input: a component-library profile can now declare `dateEntry: 'digits'`, and the date is entered by typing its digits one key at a time instead of filling the formatted string, which the mask rewrote into a different date.
- ac55857: Fix `qa.browser_select_option` and the generated widget helpers on a Kendo UI for Angular multiselect: wait for a popup's animation before clicking an option and before deciding it needs closing (a pressed Escape dropped the choice just made), and open the multiselect through its input instead of its middle, where a chip sits.
- d956f25: Make `qa explore` wait for a page to finish rendering (content present, no busy indicator, DOM quiet) before reading it, so single-page applications that render after the load event no longer produce an empty registry. A page that never settles is read as it is and reported with the `EXPLORE_PAGE_NOT_SETTLED` warning.
- 06c0685: `qa.browser_select_option` no longer fails when the list closes itself between finding an option and clicking it. The first click is bounded to five seconds; if it cannot land, the popup is reopened and the click repeated once with the full action timeout, and that second failure is the one reported. The option helpers in a generated locator module do the same.
- 8b52efc: Choosing an option of a list widget (`qa.browser_select_option` and the generated widget helpers) is made once more when the widget does not show the choice at first, as it can on a loaded machine. A widget that still does not show it is reported as before.
- Updated dependencies [32bdb52]
- Updated dependencies [dfafb00]
- Updated dependencies [dc289ad]
- Updated dependencies [ac55857]
- Updated dependencies [a6bc034]
- Updated dependencies [d6dfc44]
- Updated dependencies [c3967a9]
- Updated dependencies [9fd9564]
- Updated dependencies [f664f1c]
- Updated dependencies [2e4885c]
- Updated dependencies [eb9580e]
- Updated dependencies [e0a6192]
- Updated dependencies [c649f7d]
- Updated dependencies [2338a38]
- Updated dependencies [18f524e]
- Updated dependencies [cc53150]
- Updated dependencies [35d621d]
- Updated dependencies [770cc78]
- Updated dependencies [8cf3406]
- Updated dependencies [953c27d]
- Updated dependencies [cd183b0]
- Updated dependencies [1cc0c79]
- Updated dependencies [f17c924]
- Updated dependencies [b5ee556]
- Updated dependencies [c7d5747]
- Updated dependencies [552493f]
- Updated dependencies [c4db737]
- Updated dependencies [088549c]
- Updated dependencies [4e43236]
- Updated dependencies [68de716]
- Updated dependencies [ed23378]
- Updated dependencies [87e1cca]
- Updated dependencies [06c0685]
- Updated dependencies [68f1be0]
- Updated dependencies [210e92b]
- Updated dependencies [bea8a20]
- Updated dependencies [f1dc0fb]
- Updated dependencies [29c8fdb]
- Updated dependencies [16cf78b]
- Updated dependencies [8b52efc]
  - @qa-ai-stlc/schemas@1.6.0
  - @qa-ai-stlc/core@1.6.0

## 1.5.0

### Minor Changes

- 1e2ab70: Move six project-specific engine constants into config (P6-23), each defaulting to its former hardcoded value so behavior does not change without config:

  - `selectors.stabilityViewports` — the viewports a locator candidate is scored at (was: desktop/tablet/mobile, unconditionally).
  - `selectors.defaultLoginSelectors` — the generic login-form selectors used when an identity's own `selectors` names none.
  - `selectors.extraStableAttributes` — attributes, beyond `testIdAttribute`, synthesized as an extra CSS candidate when an element carries one.
  - `selectors.generatedIdPatterns` — regular expressions an `id` is checked against before it is used as a CSS fallback candidate, so a framework-generated id (React's `useId`, a CSS-module hash) is never picked.
  - `environments.<name>.navigationTimeoutMs` / `actionTimeoutMs` — Playwright's navigation and action timeouts for `qa.browser_navigate`/`_click`/`_fill`, per ADR-011 a field of the environment rather than a generic overrides block.
  - `evidence.httpBodyPreviewMaxLength` — the cap on a stored HTTP response-body preview (`qa.http_execute`), was a hardcoded 4000.

  `navigationTimeoutMs`/`actionTimeoutMs` apply to the interactive `qa.browser_*` session only; explorer's own crawl, analysis and registry-build navigation, and scripted login, are unchanged and still use Playwright's default. `extraStableAttributes` is not available during manual pick mode, which has no live DOM read for an arbitrary attribute.

- a9488cb: `qa explore` / `qa.explore` now derives a discovered API surface from the crawl's own traffic and
  writes it to `.qa/selectors/endpoints.json`, merging with anything already stored there: every
  request is redacted, then collapsed onto a templated path (`/tasks/8213`, `/tasks/t-1` →
  `/tasks/{id}`) with a capped sample of the raw paths it was collapsed from. `qa.explore`'s result
  gains `endpointsPath` and `endpointCount`. `ApiEndpointSchema` (`@qa-ai-stlc/schemas`) gains an
  optional `examples` field to hold that sample.

### Patch Changes

- 434e07f: Load the configuration in two layers (ADR-011): `.qa/config.yaml` plus an optional, git-ignored `.qa/config.local.yaml`, or the file named by `QA_CONFIG_LOCAL`. The local layer may set only `environments`, `identities`, `source` and `agents`; objects merge key by key and arrays and scalars replace. Validation errors name the file each bad value came from. Every CLI command except `init` prints a `CONFIG_RELAXATION` warning to stderr for each allowlist entry or `tlsInsecure: true` that the local layer adds. `qa init` adds `/config.local.yaml` to `.qa/.gitignore`, including in existing projects.
- 891c692: Fixed pick mode silently dropping every capture when a component library draws a decorative label
  or icon as a sibling overlapping the real control (e.g. a floating-label input): the click-target
  resolution only walked ancestors of the click's target, so a click landing on the overlay resolved
  to nothing. It now also hit-tests every element stacked at the click's coordinates as a fallback.
- fbbbab7: Fixed `config.yaml`'s `selectors.testIdAttribute` being silently ignored: the crawler, pick mode
  and static source analysis all hardcoded `data-testid` regardless of what was configured, so an
  application using a different stable test attribute (e.g. `data-ui-id`) got no test-id locator
  signal at all. The configured attribute is now read consistently by exploration, and by Playwright
  itself (`getByTestId()`) during both live stability scoring and generated test execution.
- Updated dependencies [4da23d6]
- Updated dependencies [1e2ab70]
- Updated dependencies [21e7319]
- Updated dependencies [84ed459]
- Updated dependencies [08972c0]
- Updated dependencies [434e07f]
- Updated dependencies [a9488cb]
- Updated dependencies [16b80d4]
- Updated dependencies [fbbbab7]
  - @qa-ai-stlc/core@1.5.0
  - @qa-ai-stlc/schemas@1.5.0

## 1.4.0

### Patch Changes

- Updated dependencies [97a57f7]
  - @qa-ai-stlc/core@1.4.0
  - @qa-ai-stlc/schemas@1.4.0

## 1.3.0

### Patch Changes

- 6c06b46: Fixes two bugs that made `qa validate` always report false tampering right after a clean `qa
explore`: `persistExploreResult` registered `selectors/registry.json` and
  `selectors/missing-test-ids.json` with a hash computed from a differently-formatted
  `JSON.stringify` than what was actually written to disk, and `qa validate`'s tamper sweep resolved
  `tests/qa/locators.ts` (registered outside `.qa/`, per ADR-006) under `.qa/` instead of the project
  root.
- Updated dependencies [6d5c9da]
- Updated dependencies [efb7692]
- Updated dependencies [ddd1bcd]
- Updated dependencies [6c06b46]
- Updated dependencies [535e2e9]
- Updated dependencies [592d606]
- Updated dependencies [671249f]
  - @qa-ai-stlc/core@1.3.0
  - @qa-ai-stlc/schemas@1.3.0

## 1.0.3

### Patch Changes

- Updated dependencies [8ec2ace]
- Updated dependencies [30446d2]
- Updated dependencies [9a5b1fe]
- Updated dependencies [e0603c1]
- Updated dependencies [344852d]
- Updated dependencies [72ebb8e]
- Updated dependencies [9380d0d]
- Updated dependencies [1ff0e16]
- Updated dependencies [43c1c0e]
- Updated dependencies [d72dc03]
- Updated dependencies [1775c76]
- Updated dependencies [71c360e]
  - @qa-ai-stlc/schemas@1.1.0
  - @qa-ai-stlc/core@1.2.0

## 1.0.2

### Patch Changes

- Updated dependencies [47ce6c6]
  - @qa-ai-stlc/core@1.1.0

## 1.0.1

### Patch Changes

- 3590f7a: Fixes a silent failure mode found during a manual end-to-end eval (#329): `environments.<name>.allowlist`
  entries were validated only as non-empty strings, so a plausible-looking but wrong value (a port or
  scheme, e.g. `"localhost:4310"` instead of `"localhost"`) passed `qa config add environment` and
  `config.yaml` validation, then made every `qa explore` crawl navigation fail the allowlist check —
  since the check compares against `URL.hostname`, which is always port-stripped — with 0 elements and
  no diagnostic, indistinguishable from "the app has nothing." `EnvironmentConfigSchema.allowlist`
  (`packages/schemas`) now rejects an entry containing a scheme, port or path with a clear error
  message. `qa explore` (`packages/explorer`) also now warns with a coded `EXPLORE_START_URL_NOT_ALLOWED`
  message whenever a crawl visits 0 pages because the environment's own `baseUrl` fails its allowlist.
- Updated dependencies [3590f7a]
- Updated dependencies [af2f3da]
  - @qa-ai-stlc/schemas@1.0.1
  - @qa-ai-stlc/core@1.0.1

## 1.0.0

### Major Changes

- 81bf690: Fix `computeElementId` prioritizing locator-quality signals (`accessibleName`, `label`) over
  `testId` when computing an element's identity, and having no disambiguator for two distinct
  elements that share the same signal on one page. `accessibleName`/`label` can legitimately change
  with live page content (a "Cart (3)" button's accessible name changes the moment the badge count
  does), so an element whose `data-testid` never changed was still getting a new `elementId` on
  every crawl where that text differed — breaking continuity for anything keyed by `elementId`
  across crawls (degraded-selector tracking, evidence links). Two elements sharing the same name on
  one page (e.g. two "Delete" buttons in a list) also collided outright, since the position-based
  fallback was only ever used when every named signal was absent, never as a tiebreaker.

  `computeElementId` now prefers `testId` first, and `createElementIdAssigner()` tracks an
  occurrence index per `(url, kind, signal)` across one crawl or pick-mode batch so same-signal
  duplicates never collide.

  Breaking: stored `elementId` values change on the next `qa explore` run for elements whose
  identity depended on `accessibleName`/`label` ranking above `testId` — expect every such element
  to show up once as "removed" and once as "added" in that run's diff, not as a behavior change to
  review, since the elements themselves have not changed.

### Minor Changes

- 17d5441: Environments can now opt in to reaching a server behind a self-signed or internal-CA TLS
  certificate (P2-18): `environments.<name>.tlsInsecure: true` in `config.yaml` (`EnvironmentConfigSchema`,
  `packages/schemas`) bypasses certificate validation for that environment's `qa doctor` reachability
  check and every `qa explore`/`qa.browser_open` browser session, including scripted login. Off by
  default — an environment without it behaves exactly as before, rejecting an untrusted certificate.
  Enabling it prints a coded warning (`ENVIRONMENT_TLS_INSECURE`) on every run that uses it, since it
  weakens a real security guarantee.
- c7a5c3d: Fix stability scoring discarding its own result and reloading the page once per element.
  `buildSelectorRegistry` scored only the policy-picked primary candidate and then ignored the
  score when choosing which candidate to keep, so a lower-priority candidate that would have scored
  more stable than the policy-preferred one was never surfaced or used. Scoring also reloaded the
  page and resized the viewport once per interactive element — 200 reloads to score one 200-element
  page.

  `scorePageCandidates` (new) batches every check (unique now, survives one shared reload, survives
  each shared viewport resize) across every candidate of every element on a page in a single pass,
  scoring every synthesized candidate rather than only the primary. `buildSelectorRegistry` now
  promotes whichever candidate actually scored highest to `locatorCandidates[0]` instead of trusting
  policy order alone.

  Not breaking: `scoreLocatorStability` (single-candidate scoring, used by `qa explore --verify`) is
  unchanged. Expect `qa explore`'s registry diff to show more `degraded`/reordered entries on the
  next run for pages where a non-primary candidate now proves more stable than the policy-picked
  one — a more accurate result, not a regression.

### Patch Changes

- 185e50e: Fix `isUrlAllowed`/`assertUrlAllowed` (`@qa-ai-stlc/core`) only ever comparing a URL's hostname
  against the domain allowlist, never its scheme or port: `http://staging.example.test:9999/` passed
  against an allowlist of `['staging.example.test']` even when the environment's configured
  `baseUrl` was `https://staging.example.test/` on the default port. A redirect or attacker-supplied
  link to the same host on plain HTTP, or on an arbitrary port, was treated as in-scope by every
  safe-mode enforcement point: `qa.browser_navigate`/`qa.browser_open` sessions, and `qa explore`'s
  crawl, page analysis, selector-registry build and `--verify` passes.

  Both functions now also require the effective scheme and port (explicit, or the scheme's default)
  to match the environment's `baseUrl` — one environment is one scheme-and-port policy across every
  allowed host, not just `baseUrl`'s own. `BrowserSession` now carries its `baseUrl` alongside its
  allowlist so `qa.browser_navigate` can enforce this on a session opened earlier, and every
  explorer entry point (`crawl`, `analyzePages`, `buildSelectorRegistry`, `qa explore --verify`)
  threads the environment's `baseUrl` through the same way it already threads the allowlist.

  Breaking for `@qa-ai-stlc/core`: `isUrlAllowed` and `assertUrlAllowed` now take a required
  `baseUrl` parameter; `createBrowserSafeModeRouteHandler` and `OpenBrowserSessionOptions` /
  `BrowserSession` (`baseUrl`) changed to match. Breaking for `@qa-ai-stlc/explorer`:
  `createSafeModeRouteHandler`, `AnalyzePagesOptions` and `BuildSelectorRegistryOptions` now require
  `baseUrl` alongside `allowlist`.

- 6d8ac0a: Fix `qa explore` (crawl, static-analysis build pass, and `--verify`) never enforcing the domain
  allowlist inside its own safe-mode route handler: `#279` fixed this for a live
  `qa.browser_navigate`/`qa.browser_open` session in `@qa-ai-stlc/core`, but
  `packages/explorer/src/safe-mode.ts` was a separate, independent implementation that only checked
  the HTTP method, not the URL. `crawl()`'s own link-following already filtered which links it
  queued, but the route handler saw every request the page actually made — a redirect or an
  in-page-triggered navigation off the allowlist reached the network with nothing to catch it, and
  `qa explore --verify` (fixed by `#280` to install this handler at all, but not to make it
  allowlist-aware) had the same gap.

  `createSafeModeRouteHandler` now takes the session's allowlist and blocks a GET off it the same
  way `@qa-ai-stlc/core`'s browser session handler does, reusing its `isUrlAllowed` check instead of
  duplicating the logic. `crawl()`, `analyzePages()`, `buildSelectorRegistry()` and `qa explore
--verify` all pass the environment's configured allowlist through.

- 1f205dd: Fix `pii`/`dynamicText` on a selector registry element being required booleans that every
  producer (crawl, static analysis, pick mode) hardcoded to `false`, with no detection logic
  anywhere in the repo. A required `false` read as "checked, and clean" — a claim nothing had
  verified (AGENTS.md 12.5, honest statuses).

  `SelectorElementSchema` now makes both fields optional; every producer omits them instead of
  asserting `false`, so a consumer can tell "not yet evaluated" from an actual check that found
  nothing. Not breaking: an existing registry with `pii: false`/`dynamicText: false` still validates
  unchanged, and no consumer branches on either field today.

- 6c1ba4f: Fix static source analysis truncating a tag at the first `>` it finds, including one inside a
  quoted attribute value or inside a `{...}` JSX/Vue/Angular expression container. An inline arrow
  handler (`onClick={() => save()}`), one of the most common idioms in real frontend code, contains
  a `>` well before the tag's real end, so any `data-testid`/`aria-label`/`role` written after it in
  the same tag was never seen — the element was reported as missing a test id it actually has. The
  scan now tracks quote and brace state instead of doing a bare `indexOf('>')`.
- 22d0436: Fix `analyzeStaticSource` silently discarding every finding past a tag whose quote or `{...}`
  brace tracking never balances before the end of the file: `#281`'s `findTagEnd` returns `-1` in
  that case, and the caller treated `-1` the same as "no more tags in the file," aborting the whole
  scan. A single confusing construct anywhere in a file (an apostrophe inside a regex literal, an
  unbalanced brace inside a template literal) could silently drop a large fraction of a "missing
  test ID" report with no error or warning.

  `findStaticElements` now resumes scanning right after the unclosed `<` instead of aborting the
  file, treating it as literal text — the same accepted false-positive/false-negative risk the
  scanner already documents, not a new failure mode that cascades across the rest of the file.

- e1f1308: Fix `qa explore --verify` navigating with no safe-mode route handler installed at all, unlike
  every other operation that drives a browser, and unconditionally reporting `blockedRequestCount: 0`
  in its report regardless of what actually happened. `--verify` now installs the same route handler
  `qa explore`'s registry build uses and reports the real count of non-GET requests it blocked.
- Updated dependencies [bcad827]
- Updated dependencies [17d5441]
- Updated dependencies [8c8971b]
- Updated dependencies [185e50e]
- Updated dependencies [adaa974]
- Updated dependencies [bb0a0aa]
- Updated dependencies [e288603]
- Updated dependencies [2334df3]
- Updated dependencies [2235987]
- Updated dependencies [c1f4de6]
- Updated dependencies [e968493]
- Updated dependencies [1f205dd]
- Updated dependencies [d1b29ee]
- Updated dependencies [71bbbf7]
- Updated dependencies [f44a75b]
  - @qa-ai-stlc/schemas@1.0.0
  - @qa-ai-stlc/core@1.0.0

## 0.7.2

### Patch Changes

- Updated dependencies [0e329ac]
  - @qa-ai-stlc/core@0.11.0

## 0.7.1

### Patch Changes

- Updated dependencies [0679258]
  - @qa-ai-stlc/schemas@0.9.0
  - @qa-ai-stlc/core@0.10.0

## 0.7.0

### Minor Changes

- 65d8538: Add MCP tools for every engine operation the CLI already exposes: `qa.doctor`, `qa.explore`,
  `qa.scope`, `qa.cases_add`, `qa.approve` and `qa.validate`. Each tool calls the exact same
  underlying operation its CLI command calls — `runDoctor`, `runScope`, `runCasesAdd`, `runApprove`
  and `runValidate` moved from `@qa-ai-stlc/cli` into `@qa-ai-stlc/core` as reusable, `EngineContext`-driven
  functions, and `runExplore`'s crawl/static-analysis/`--verify` logic moved into `@qa-ai-stlc/explorer`
  for the same reason — so the CLI and the MCP server share one implementation instead of two. `qa
explore`'s manual pick-mode capture (`--pick <url>`) stays CLI-only: it opens a headed browser for
  a human to click through, which an agent cannot drive over MCP's stdio transport. `report` has no
  CLI command yet, so it has no MCP tool yet either.

  `@qa-ai-stlc/core` gains a public `EngineContext` interface (`CommandContext` minus the CLI's own
  `io`/`json` concerns) that both the CLI and the MCP server build their own adapters into.

### Patch Changes

- Updated dependencies [65d8538]
  - @qa-ai-stlc/core@0.9.0

## 0.6.5

### Patch Changes

- Updated dependencies [554ec6d]
  - @qa-ai-stlc/schemas@0.8.0
  - @qa-ai-stlc/core@0.8.0

## 0.6.4

### Patch Changes

- Updated dependencies [859a980]
  - @qa-ai-stlc/core@0.7.0

## 0.6.3

### Patch Changes

- Updated dependencies [0b5fbd6]
  - @qa-ai-stlc/schemas@0.7.0
  - @qa-ai-stlc/core@0.6.0

## 0.6.2

### Patch Changes

- Updated dependencies [a6629ed]
  - @qa-ai-stlc/core@0.5.1

## 0.6.1

### Patch Changes

- Updated dependencies [524a9c8]
  - @qa-ai-stlc/core@0.5.0

## 0.6.0

### Minor Changes

- 143e889: Add static route extraction to `@qa-ai-stlc/explorer`: `analyzeStaticRoutes()` extracts client-side route declarations from source — React Router's `<Route path="...">` JSX, and Vue Router's/Angular's `path: '...'` route-config objects under a `routes` array — with file and line locations, using the same lightweight lexical scan `analyzeStaticSource()` already uses rather than a per-framework AST parser. `mergeStaticRoutes()` merges the findings into a crawler-produced `RouteMap`, resolving each path against the map's own `startUrl` origin and skipping a route the crawler already found.

  `@qa-ai-stlc/schemas`'s `RouteDiscoveryMethodSchema` gains a `'static'` value, and `DiscoveredRouteSchema` gains an optional `sourceLocation` (the file and line a static route was found at, since there is no live navigation to point at instead).

### Patch Changes

- Updated dependencies [143e889]
  - @qa-ai-stlc/schemas@0.6.0
  - @qa-ai-stlc/core@0.4.1

## 0.5.1

### Patch Changes

- f301cb4: Add the `qa explore` command to `@qa-ai-stlc/cli`: crawls the configured environment, synthesizes and scores locator candidates, and writes `.qa/selectors/registry.json`, `.qa/selectors/missing-test-ids.json` and the generated `tests/qa/locators.ts`, registering all three in the manifest. `--static` merges in static source analysis findings when `source.path` is configured; `--pick <url>` runs a manual pick-mode session against one page instead of crawling. `--verify` re-checks every stored, non-deprecated element's primary candidate against the live page it was found on and exits non-zero when one no longer resolves as well as it did when last recorded — the signal a stale selector (for example a renamed test ID) needs.

  `@qa-ai-stlc/schemas`'s `SelectorElementSchema` gains an optional `pageUrl`, recorded by a `crawl`/`manual` entry so `qa explore --verify` knows which live page to re-check a stored element's candidates against.

  `@qa-ai-stlc/core`'s `FileSystem` port gains `listFiles()`, listing every regular file under a directory tree recursively; `qa explore --static` uses it to discover source files to scan.

- Updated dependencies [f301cb4]
  - @qa-ai-stlc/core@0.4.0
  - @qa-ai-stlc/schemas@0.5.0

## 0.5.0

### Minor Changes

- aa0b59d: Add manual pick mode to `@qa-ai-stlc/explorer`: `injectPickModeOverlay()` opens a headed-browser overlay a human clicks through to capture interactive elements, `waitForPickModeCompletion()` collects every capture once the human confirms they are done, `capturePickModeElements()` synthesizes and scores locator candidates for each one against the live page, and `finalizeManualSelectorEntries()` turns confirmed names into `source: 'manual'` registry entries. A manually-picked element gets the same `elementId` a crawl would assign it, so a page later crawled does not duplicate a pick-mode entry. Every click is intercepted before it reaches the application (safe mode), so pick mode never submits a form or triggers a real navigation.

## 0.4.0

### Minor Changes

- 3bb0f18: Add the selector registry to `@qa-ai-stlc/explorer`: `buildSelectorRegistry()` assembles a `SelectorRegistry` from a `PageModelSet`, synthesizing locator candidates for every interactive element and scoring the primary candidate's stability in a fresh live pass over the same URLs. Each element gets a stable `elementId` derived from its page, kind and best available name, so it survives a DOM reorder across two crawls. `mergeSelectorRegistry()` keeps history on re-crawl: an element the fresh crawl no longer finds is kept, not deleted, with `deprecatedAt` stamped the first time it goes missing. `diffSelectorRegistry()` reports elements added, removed or degraded (a lower stability score) between two crawls.

  `@qa-ai-stlc/schemas`'s `SelectorElementSchema` now allows an empty `locatorCandidates` array: the `strict-no-css` synthesis policy can legitimately find no candidate at all for an element with no role, test ID, label, placeholder or text signal, and the element is still recorded (with `stabilityScore: 0`) instead of being silently dropped.

- 99ddeb2: Add stability scoring to `@qa-ai-stlc/explorer`: `scoreLocatorStability()` resolves one of P1-08's `LocatorCandidate`s against a live page and scores it 0..1 by verifying uniqueness now (a hard gate — a candidate resolving to anything but exactly one element scores 0), then survival across a page reload and each of a configurable set of viewport sizes (desktop/tablet/mobile by default). The original viewport is restored before returning, so scoring one element does not affect the next. `resolveCandidateLocator()` maps a candidate's strategy to the matching `AuthPage` locator method.

  `@qa-ai-stlc/core`'s `AuthPage` port gained `getByRole()`, `getByTestId()`, `getByLabel()`, `getByPlaceholder()`, `getByText()`, `locator()` (each returning a `PageLocator` with `count()`), `reload()`, `setViewportSize()` and `viewportSize()`, mirroring Playwright's own `Page`/`Locator` API exactly so `playwrightBrowserLauncher` needs no glue code.

### Patch Changes

- Updated dependencies [3bb0f18]
- Updated dependencies [99ddeb2]
  - @qa-ai-stlc/schemas@0.4.0
  - @qa-ai-stlc/core@0.3.0

## 0.3.0

### Minor Changes

- 033e9a1: Add locator synthesis to `@qa-ai-stlc/explorer`: `synthesizeLocatorCandidates()` builds an ordered `LocatorCandidate[]` for an interactive element under three policies — `playwright-default` (role, testId, label, placeholder, text, CSS last), `testid-first`, and `strict-no-css` (never emits the CSS fallback). CSS candidates are always flagged `fragile: true` and built from a captured tag name and sibling position, so an element with no accessible role, label, placeholder or text still gets a candidate.

  `@qa-ai-stlc/schemas`'s `InteractiveElement` gained the raw attributes locator synthesis needs (`role`, `label`, `placeholder`, `htmlId`, `tagName`, `nthOfType`), captured by the same page-element extraction added in P1-07 and subject to the same untrusted-data length caps.

### Patch Changes

- Updated dependencies [033e9a1]
  - @qa-ai-stlc/schemas@0.3.0
  - @qa-ai-stlc/core@0.2.1

## 0.2.0

### Minor Changes

- 27866c6: Add page analysis to `@qa-ai-stlc/explorer`: `analyzePages()` builds a structured `PageModel` for each URL in a crawl's `RouteMap` — accessibility tree, interactive elements, forms, tables and dialogs — all length- and count-capped as untrusted, page-derived data. Page-state judgments (empty/loading/error) are deliberately not classified by the engine; only the structural signals an agent can interpret are captured.

  `@qa-ai-stlc/core`'s `AuthPage` port gained `ariaSnapshotJSON()`, wrapping Playwright's own accessibility snapshot.

  `@qa-ai-stlc/schemas` gained `PageModelSetSchema` (artifact kind `page-models`).

### Patch Changes

- Updated dependencies [27866c6]
  - @qa-ai-stlc/core@0.2.0
  - @qa-ai-stlc/schemas@0.2.0

## 0.1.0

### Minor Changes

- 823eb39: Add `@qa-ai-stlc/explorer`, the crawler: route discovery from a start URL following only in-allowlist links, in safe mode (every non-GET request is intercepted and cancelled), producing a `RouteMap` artifact and a redactable HAR-shaped request log. Crawling can sign in first through an optional identity, reusing `authenticate()`.

  `@qa-ai-stlc/core`'s `AuthPage`/`AuthBrowser` ports gained `route()`, `evaluate()`, a typed `goto()` response, and `newContext(options)` to replay a captured session — needed by the crawler and available to any other consumer.

  `@qa-ai-stlc/schemas` gained `RouteMapSchema` (artifact kind `route-map`), the crawler's own output artifact.

### Patch Changes

- Updated dependencies [823eb39]
  - @qa-ai-stlc/core@0.1.0
  - @qa-ai-stlc/schemas@0.1.0
