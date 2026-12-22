# fihin
Distance on a sphere is not Euclidean; haversine is the usual approximation.

It is not: degrees-minutes-seconds strings use several symbol conventions, while polygons that cross the antimeridian need special handling.

## More docs

- [Usage](./USAGE.md)
- [Design](./DESIGN.md)

## Getting it



```sh
pip install git+https://github.com/gomyx/fihin
```



From code: It is easy to assume this is solved.

## Running it



```sh
python -m fihin sample.geo
```



Patches with a fixture are easy to merge.



```python
from main import run

code = run(["--write", "sample.geo"])
raise SystemExit(code)
```



Findings go to stdout, diagnostics to stderr.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N points |
| `--fail-fast` | stop at the first finding |

## Motivation

Exit codes: 0 clean, 1 findings, 2 unreadable input. fihin - geohash cell for geographic coordinates, in Python

## What it catches

- Distance on a sphere is not Euclidean; haversine is the usual approximation.
- Ring winding order matters in GeoJSON RFC 7946.
- GeoJSON puts longitude before latitude, the reverse of most maps.

## Questions

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.


## Helping out

Ambiguity is reported, never guessed.

## Notes on geographic coordinates

Single file, standard library only. Polygons that cross the antimeridian need special handling. GeoJSON puts longitude before latitude, the reverse of most maps. Output is ordered and reproducible. Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. WGS84 and web mercator coordinates look alike but are not interchangeable.

## Sample output



```
fihin [pass] point #1: degrees-minutes-seconds strings use several symbol conventio
fihin [pass] point #2: polygons that cross the antimeridian need special handling
fihin [repair] point #3: distance on a sphere is not Euclidean; haversine is the usua
fihin [repair] point #4: ring winding order matters in GeoJSON RFC 7946
fihin [pass] point #5: GeoJSON puts longitude before latitude, the reverse of most 
fihin [note] point #6: WGS84 and web mercator coordinates look alike but are not in
fihin [repair] point #7: degrees-minutes-seconds strings use several symbol conventio
fihin [note] point #8: polygons that cross the antimeridian need special handling
```



## Tests

Small Python command for geohash cell across geographic coordinates, written so the output can be committed and diffed. A fixed bug gets a new fixture.

## Choices made

Ring winding order matters in GeoJSON RFC 7946. Degrees-minutes-seconds strings use several symbol conventions. Works on Python 3.10 or newer.

## History

- main: work in progress.
