# xakov

Lint-style magic bytes checks for media types, implemented in TypeScript with zero dependencies.

Magic bytes checks for media types (typescript, single file, no dependencies)

## Documentation

- [Usage](./USAGE.md)
- [Design](./DESIGN.md)

## Setup

```sh
npm install github:tahuq/xakov
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx xakov sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N types |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## The problem

What goes wrong in practice: parameters like charset are part of the media type and change its meaning; and separately, type and subtype are case-insensitive, parameter values may not be.

## Checks

- Multipart boundaries must not appear inside any part body.
- Application/octet-stream is the safe default for unknown binary data.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- File extensions map to types differently across operating systems.

## Common questions

**Large inputs?**
It reads types incrementally, so memory use stays low.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Parameters like charset are part of the media type and change its meaning. Type and subtype are case-insensitive, parameter values may not be. Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. Browsers sniff content and may ignore a declared type unless nosniff is set. File extensions map to types differently across operating systems.

## Example run

```
[WARN] xakov type=1 parameters like charset are part of the media type and chang
[OK] xakov type=2 type and subtype are case-insensitive, parameter values may 
[WARN] xakov type=3 multipart boundaries must not appear inside any part body
[FIXABLE] xakov type=4 application/octet-stream is the safe default for unknown bin
[WARN] xakov type=5 browsers sniff content and may ignore a declared type unless
[OK] xakov type=6 file extensions map to types differently across operating sy
[WARN] xakov type=7 parameters like charset are part of the media type and chang
[FIXABLE] xakov type=8 type and subtype are case-insensitive, parameter values may 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.
