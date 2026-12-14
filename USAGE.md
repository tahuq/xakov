# xakov usage

Lint-style magic bytes checks for media types, implemented in TypeScript with zero dependencies.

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
