set shell := ["nu", "-c"]

prek := "prek/.pre-commit-config.yaml"

default: list

install:
  @bun install
  @prek --config {{prek}} install

list:
  @just --list

[script("nu", "--no-config-file")]
[positional-arguments]
prek *args: install
  def --wrapped main [...args: string] {
    ^prek --config {{prek}} ...$args
  }

run: install
  @bun run root/actual/index.ts

test: install
  @bun test root/actual/index.test.ts
