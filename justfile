set shell := ["nu", "-c"]

default: list

install:
  @bun install
  @prek -c prek/.pre-commit-config.yaml install

list:
  @just --list

prek: install
  @prek --config prek/.pre-commit-config.yaml run

run: install
  @bun run root/actual/index.ts

test: install
  @bun test root/actual/index.test.ts
