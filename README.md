# Rewrite Almost Anything — Examples

Companion repository containing migration configurations (`migration.config.json`) and behavioral verification oracles for [Rewrite Almost Anything (RAA)](https://github.com/jafreck/RewriteAlmostAnything).

## Examples

| Example | Source | Target | Oracle | Ported Output |
|---|---|---|---|---|
| [`weekday`](weekday) | TypeScript | Rust (3-crate workspace) | CLI parity (`weekday/source/oracle.mjs`) | Self-contained starter |
| [`celeborn-worker`](celeborn-worker) | Java / Scala ([Apache Celeborn](https://celeborn.apache.org/) 0.7.0) | Rust (100% safe) | 53 live JVM Master/Worker/ShuffleClient, HDFS & S3 scenarios (`celeborn-worker/oracle`) | [jafreck/celeborn-worker-rs](https://github.com/jafreck/celeborn-worker-rs) |
| [`geos`](geos) | C++ ([GEOS](https://libgeos.org/) 3.15.1) | Rust (100% safe) | 19-suite C++ differential oracle (`geos/oracle`) | [jafreck/geos-rs](https://github.com/jafreck/geos-rs) |
| [`libarchive`](libarchive) | C ([libarchive](https://www.libarchive.org/) 3.8.12) | Rust (100% safe) | Live C differential probe & CLI oracle (`libarchive/oracle`) | [jafreck/libarchive-rs](https://github.com/jafreck/libarchive-rs) |
| [`postgres`](postgres) | C ([PostgreSQL](https://www.postgresql.org/) 19.0) | Rust (safe core + quarantined `pg-sys-*`/`pg-ffi-*`) | 15-scenario live C differential, wire, replication, storage & TAP oracle (`postgres/oracle`) | — |

## Prerequisites

- **Node.js** `>= 26`
- **[Rewrite Almost Anything (`raa`)](https://github.com/jafreck/RewriteAlmostAnything)** installed and available on your `PATH` (or built locally)
- Source SCIP indexer and target toolchain (e.g., `rustc` / `cargo` / `clippy` / `rustfmt`) required by the example you want to run

## Setup

Install oracle dependencies (used by the Celeborn protobuf/OpenAPI harness and oracle test suites):

```bash
npm install
npm run build:celeborn-proto
```

## Running an Example

For self-contained `weekday`:

```bash
cd weekday
raa preflight -c migration.config.json
raa run -c migration.config.json
```

For large upstream projects (`celeborn-worker`, `geos`, `libarchive`, `postgres`), clone the pinned upstream repository into `<example>/source` before running `raa preflight` and `raa run`:

```bash
cd geos
# Clone the pinned GEOS commit into ./source and capture the baseline bundle
raa preflight -c migration.config.json
raa run -c migration.config.json
```

## Oracle Tests

```bash
npm run lint              # Typecheck + oxlint across oracle harnesses and tests
npm test                  # Run all oracle test suites (Celeborn, GEOS, libarchive, PostgreSQL)
npm run test:celeborn     # Celeborn oracle tests only
npm run test:geos         # GEOS oracle tests only
npm run test:libarchive   # libarchive oracle tests only
npm run test:postgres     # PostgreSQL oracle tests only
```
