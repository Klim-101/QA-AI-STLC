# @qa-ai-stlc/runner-api

## 1.16.1

### Patch Changes

- @qa-ai-stlc/core@1.16.1
  - @qa-ai-stlc/runner-playwright@1.16.1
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
  - @qa-ai-stlc/runner-playwright@1.16.0

## 1.15.0

### Patch Changes

- Updated dependencies [4ee39ea]
  - @qa-ai-stlc/core@1.15.0
  - @qa-ai-stlc/runner-playwright@1.15.0
  - @qa-ai-stlc/schemas@1.15.0

## 1.14.2

### Patch Changes

- Updated dependencies [6e36036]
  - @qa-ai-stlc/core@1.14.2
  - @qa-ai-stlc/runner-playwright@1.14.2
  - @qa-ai-stlc/schemas@1.14.2

## 1.14.1

### Patch Changes

- Updated dependencies [29bc53b]
- Updated dependencies [483a711]
  - @qa-ai-stlc/core@1.14.1
  - @qa-ai-stlc/runner-playwright@1.14.1
  - @qa-ai-stlc/schemas@1.14.1

## 1.14.0

### Patch Changes

- Updated dependencies [1d566ab]
- Updated dependencies [7e5b155]
- Updated dependencies [256380c]
- Updated dependencies [caf298b]
- Updated dependencies [14cadbb]
- Updated dependencies [3026937]
  - @qa-ai-stlc/core@1.14.0
  - @qa-ai-stlc/schemas@1.14.0
  - @qa-ai-stlc/runner-playwright@1.14.0

## 1.13.0

### Patch Changes

- Updated dependencies [ad5e756]
- Updated dependencies [b1c61d1]
- Updated dependencies [5cc4ac7]
- Updated dependencies [626f41c]
- Updated dependencies [9f40a76]
  - @qa-ai-stlc/core@1.13.0
  - @qa-ai-stlc/schemas@1.13.0
  - @qa-ai-stlc/runner-playwright@1.13.0

## 1.12.1

### Patch Changes

- Updated dependencies [eecace0]
- Updated dependencies [06816a0]
- Updated dependencies [54311ad]
- Updated dependencies [1d82f20]
- Updated dependencies [d535bda]
- Updated dependencies [4dc2110]
  - @qa-ai-stlc/schemas@1.12.1
  - @qa-ai-stlc/core@1.12.1
  - @qa-ai-stlc/runner-playwright@1.12.1

## 1.12.0

### Patch Changes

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
  - @qa-ai-stlc/runner-playwright@1.12.0

## 1.11.0

### Patch Changes

- Updated dependencies [ff04ffd]
- Updated dependencies [c874bfb]
- Updated dependencies [2087fda]
- Updated dependencies [a55b57f]
  - @qa-ai-stlc/schemas@1.11.0
  - @qa-ai-stlc/core@1.11.0
  - @qa-ai-stlc/runner-playwright@1.11.0

## 1.10.0

### Patch Changes

- 4810691: An api spec whose `apiAuth` profile reads its token from a browser session (`from-browser`) can now be verified and run. `qa.generation_verify` and `qa run` used to end in `API_AUTH_SESSION_REQUIRED` because nothing gave them a session. They now sign in as the run's identity (the `identity` argument, else the environment's `identity`) in a headless session under safe mode, load the environment's base URL, read the cookie, localStorage or sessionStorage key or request header the profile names, and close the session before the specs start; the token never reaches a spec, a log or a report. A run with no identity still stops with `API_AUTH_SESSION_REQUIRED`, and the remediation now names the identity. The run record names an identity only for runners that sign the specs in, so an api run does not claim a browser sign-in.
- Updated dependencies [4810691]
- Updated dependencies [ad08f4a]
- Updated dependencies [c0e163c]
- Updated dependencies [5aab58c]
- Updated dependencies [d2ede91]
  - @qa-ai-stlc/core@1.10.0
  - @qa-ai-stlc/schemas@1.10.0
  - @qa-ai-stlc/runner-playwright@1.10.0

## 1.9.0

### Patch Changes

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
  - @qa-ai-stlc/runner-playwright@1.9.0

## 1.8.0

### Patch Changes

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
  - @qa-ai-stlc/runner-playwright@1.8.0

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
  - @qa-ai-stlc/runner-playwright@1.7.0

## 1.6.0

### Minor Changes

- 9fd9564: Authenticate API specs through `apiAuth` profiles. The engine generates `tests/qa/api-auth.ts` (when an `api` spoke input is built, before a generated spec is typechecked, and before an API run); a spec calls `request.get(url, apiAuth('<profile>'))` and the profile name is a literal union, so an unknown profile fails typechecking. `runner-api` resolves the profiles a spec names, hands them to the Playwright process through its environment only, refuses to do so for a base URL outside the environment's allowlist, and scrubs the credential values from the failures it reports. A spec that carries a credential of its own (an `Authorization` or `Cookie` header, a header or query parameter a profile uses, or a `Bearer`/`Basic` value) is rejected with `HTTP_CREDENTIAL_INPUT_REJECTED` before it runs. A run that carries a credential records no Playwright trace, because a trace archive holds request headers and cannot be scrubbed. `ProcessRunOptions` gains `env` and `runPlaywrightSpecs` takes `env` and `isTraceEnabled`.
- f664f1c: Generate API specs through the verification loop. For an `api` case, `qa.generation_spoke_input` returns `apiContract` (the contract operations the case names, plus the contract SHA-256) instead of a registry slice and locator module, and `qa.generation_verify` runs the spec through `runner-api`. A generated API spec must declare `export const CONTRACT_SHA256 = "<hash>"`: verification rejects a spec that does not match the input's hash, and `runner-api` rejects a spec once the live contract hashes differently (`API_SPEC_CONTRACT_CHANGED`). `registrySlice` and `locatorModule` are now optional in the spoke input schema and required only for non-`api` cases. The `qa-generate-tests` skill documents the API flow.
- 210e92b: Add `@qa-ai-stlc/runner-api` and route `qa run --test-type api` (MCP `qa.run`) through it. Before any spec runs it loads the OpenAPI 3.x contract named by `api.source` and checks every case the spec declares: the case must be an `api` case listing the contract operations it exercises in the new optional `endpoints` field, and every one must exist in the contract, otherwise the run is rejected with `API_CASE_NOT_IN_CONTRACT` before a request is sent. The contract text is stored as `artifacts/api-contract.txt` and registered in the manifest. Contract loading and OpenAPI parsing move from the explorer into `@qa-ai-stlc/core` (`loadApiContract`), and contract URLs and discovery probes are now checked against the environment's scheme and port as well as its hostname.

### Patch Changes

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
  - @qa-ai-stlc/runner-playwright@1.6.0
