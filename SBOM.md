# SBOM: .github

- **Commit screened:** `8d9f527` (`sbom/epl-2.0-screening-2026-12-09`, 9 December 2026)
- **This repository's own licence:** EPL-2.0 (licence file LICENSE; not yet on main, which GitHub reads)
- **Target licence:** EPL-2.0. Every dependency that is distributed with QNODE must be compatible with it.
- **Depth:** screened in 1 loop(s), one per depth, from depth 1 (direct dependencies) to depth 1, the deepest this repository's tree reaches: no depth limit, every package screened.
- **Screening:** one of the eleven SBOMs of QNODE's licence screening for EPL-2.0. The report, the decisions on what may be distributed and the copyright screening are in qnode-at-home's [`docs/licensing/`](https://github.com/SecQDevOps/qnode-at-home/tree/main/docs/licensing).

**Compatible column:** ✅ yes (permissive or EPL-compatible) · ⚠️ conditional (allowed with an obligation or a decision, see the note) · ❌ no (GPL, LGPL, AGPL or a non-open licence in what is distributed: blocking under the project's rule, except an LGPL library vendored unmodified inside a third-party wheel, which is ⚠️) · ➖ not distributed (dev, test, build or CI tooling: its licence does not attach to the distributed work) · ❓ unknown (no licence found).

**Scope column:** runtime (shipped) · optional:&lt;extra&gt; (shipped with that extra) · build (build time only) · test · dev:&lt;group&gt; · ci (GitHub Actions) · image (container image).

## Summary

| packages screened | ✅ yes | ⚠️ conditional | ❌ no | ➖ not distributed | ❓ unknown |
|---:|---:|---:|---:|---:|---:|
| 14 | 0 | 0 | 0 | 14 | 0 |

## Screening loops

| loop | depth | packages first reached at this depth | ✅ | ⚠️ | ❌ | ➖ | ❓ | findings |
|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | 1 | 14 | 0 | 0 | 0 | 14 | 0 | none |

## Needs attention

Nothing: every distributed dependency is compatible.

## Full bill of materials

| Package | Version | Type | Depth | Scope | License | Compatible | Note |
|---|---|---|---:|---|---|---|---|
| actions/add-to-project | v2 | github-actions | 1 | ci | MIT | ➖ not distributed |  |
| actions/cache | v5 | github-actions | 1 | ci | MIT | ➖ not distributed |  |
| actions/checkout | v5 | github-actions | 1 | ci | MIT | ➖ not distributed |  |
| actions/github-script | v7 | github-actions | 1 | ci | MIT | ➖ not distributed |  |
| actions/setup-go | v6 | github-actions | 1 | ci | MIT | ➖ not distributed |  |
| actions/setup-node | v4 | github-actions | 1 | ci | MIT | ➖ not distributed |  |
| actions/setup-node | v5 | github-actions | 1 | ci | MIT | ➖ not distributed |  |
| astral-sh/setup-uv | v7 | github-actions | 1 | ci | MIT | ➖ not distributed |  |
| docker/build-push-action | v7 | github-actions | 1 | ci | Apache-2.0 | ➖ not distributed |  |
| docker/login-action | v4 | github-actions | 1 | ci | Apache-2.0 | ➖ not distributed |  |
| docker/setup-buildx-action | v4 | github-actions | 1 | ci | Apache-2.0 | ➖ not distributed |  |
| dtolnay/rust-toolchain | 1.99.1 | github-actions | 1 | ci | MIT | ➖ not distributed |  |
| googleapis/release-please-action | v5 | github-actions | 1 | ci | Apache-2.0 | ➖ not distributed |  |
| SecQDevOps/.github | main | github-actions | 1 | ci | — | ➖ not distributed | no licence found; licence verdict on its own: unknown |
