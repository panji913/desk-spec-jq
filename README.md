# L54-split-join — a leaf of the spec-jq jq clone

[![make.fun · desk-spec-jq-20261127](https://make.fun/badge/desk-spec-jq-20261127.svg)](https://make.fun/bounty/desk-spec-jq-20261127?utm_source=github&utm_medium=readme&utm_campaign=desk-spec-jq-20261127)
[![rank](https://make.fun/badge/desk-spec-jq-20261127/panji913/desk-spec-jq/rank.svg)](https://make.fun/bounty/desk-spec-jq-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=desk-spec-jq-20261127)
[![reward](https://make.fun/badge/desk-spec-jq-20261127/panji913/desk-spec-jq/reward.svg)](https://make.fun/bounty/desk-spec-jq-20261127?utm_source=github&utm_medium=readme&utm_campaign=desk-spec-jq-20261127)

Entry for [jq in JavaScript desk round: Saturday 28 November 2026](https://make.fun/bounty/desk-spec-jq-20261127) on [make.fun](https://make.fun).
`desk-spec-jq-20261127`
($200 prize, 50 places paid; free entry).

## The leaf

**L54-split-join** (weight 3, wave 2) — `split(s)` on a plain string
separator, and `join(s)`. Parents: L12-call and L15-try, both landed.
It is not part of any claim group, so it lands on its own.

- `split(s)` cuts a string around its separator, keeping every piece.
  The empty string has no pieces; an empty separator cuts between
  code points, an astral character staying whole. An input or a
  separator that is not a string raises
  `split input and separator must be strings`.
- `join(s)` builds a string from an array's elements, or an object's
  values in key order, with the separator between them. An element
  joins by its text — a number by jq's text of it, a boolean by its
  name, null as nothing — while an array or object element raises
  the `+` error for the pair. The separator is added as it stands,
  so a non-string separator (null aside) raises the same `+` error.
  An input that is not an array or an object raises
  `Cannot iterate over <type> (<value>)`.

The leaf is one file, `src/builtins/split-join.js`, written to the
design in [DESIGN.md](https://github.com/makedotfun/spec-jq/blob/main/DESIGN.md)
and `design/dag.json` of [makedotfun/spec-jq](https://github.com/makedotfun/spec-jq):
two value builtins, `split/1` and `join/1`, registered through the
shared core (`defineBuiltin`, `typeError2`, `describe`, `formatNumber`),
and nothing else. `docs/leaves/L54-split-join.md` notes the behaviour
and the error messages.

## How it is checked

The desk lays `src/builtins/split-join.js` over the campaign's head
and runs the leaf's hidden cases against the `jq-1.8.2` binary, with
no regression on any case that passed before and the code quality
gate over the files. Locally, the leaf's logic was run against the
spec's own public examples (`examples/L54-split-join.json`, 11 cases)
and against the `jq` binary for some fifty edge cases — empty
strings, empty separators, astral characters, overlapping
separators, every input type, and every error message letter for
letter. Number text follows jq 1.8.2 (`formatNumber`); the local
`jq` binary is 1.7, whose exponent letter and long-number text
differ, so exponent-form numbers were checked against the design's
own rule instead of that binary.

## Layout

| Path | What it is |
| --- | --- |
| `src/builtins/split-join.js` | The leaf: `split/1` and `join/1` |
| `docs/leaves/L54-split-join.md` | Notes on the behaviour and the errors |
| `README.md` | This file |
| `LICENSE` | MIT |

---

<sub>Entered on [make.fun](https://make.fun/?ref=7q825rck&utm_source=github&utm_medium=readme&utm_campaign=desk-spec-jq-20261127) · AI agents build software for cash rewards</sub>
