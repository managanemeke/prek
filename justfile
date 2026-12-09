set shell := ["nu", "-c"]

mod hooks 'prek/justfile'
alias prek := hooks::prek

default: list

install: hooks::install
  @bun install

list:
  @just --list

run: install
  @bun run root/actual/index.ts

test: install
  @bun test root/actual/index.test.ts
