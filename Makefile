.PHONY: fetch verify

export NEXT_TELEMETRY_DISABLED := 1

fetch:
	cargo fetch --locked
	npm ci --no-audit --no-fund

verify: export CARGO_NET_OFFLINE := true
verify: export npm_config_offline := true
verify:
	cargo fmt --all -- --check
	cargo clippy --workspace --all-targets --locked -- -D warnings
	cargo check --workspace --all-targets --locked
	cargo test --workspace --locked
	cargo build --workspace --locked
	npm run format
	npm run lint
	npm run typecheck
	npm test
	npm run build
