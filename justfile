set shell := ["nu", "-c"]

prek := "prek/.pre-commit-config.yaml"

default: list

install:
  @bun install
  @prek --config {{prek}} install

list:
  @just --list

prek: install
  @prek --config {{prek}} run

run: install
  @bun run root/actual/index.ts

test: install
  @bun test root/actual/index.test.ts
