# Streamem

Streamem is a scaffold for searching project memory. The Next.js app searches four synthetic print-workshop records in the browser. The Rust crates define the event and retrieval contracts for a future index.

## Development

Use Rust 1.100.0 with rustfmt and Clippy, Node.js 24.22.3 with npm, and Make. Run from the repository root.

```sh
make fetch
make verify
```

Fetch installs the locked dependencies. Verification runs formatting, linting, type checks, tests, and builds with Cargo and npm in offline mode. Fetch and verify on the same platform.

## Run locally

| Component          | Command                                                                | Address                        |
| ------------------ | ---------------------------------------------------------------------- | ------------------------------ |
| Rust health API    | `cargo run -p streamem-api`                                            | `http://127.0.0.1:4100/health` |
| Fastify health API | `npm run build -w @streamem/web-api && npm start -w @streamem/web-api` | `http://127.0.0.1:4200/health` |
| Sample archive     | `npm run dev -w @streamem/ui`                                          | `http://localhost:3000`        |

## Data contracts

An event carries its stable ID, collections, type, actor, UTC timestamp, content, references, and source citation. The consumer obtains the domain from the transport topic and passes it alongside the event. The retrieval trait describes rebuild, append, budgeted search within authorized domains, and index statistics.
