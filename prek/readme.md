# prek

Copy this directory to `prek/` at the root of a
Git repository, including the hidden files.

Install Git, [prek][1], just, Nushell, and Node.js
24 or later with npm. The first hook run also needs
access to the remote hook repositories.

## Install

From the project's root directory, run:

```sh
just prek/install
```

This installs ESLint and its plugins in
`prek/node_modules/` and registers the Git
pre-commit hook for the entire project.

## Run

Git runs the hooks on staged files at commit time.
To run them manually from the project root:

```sh
just prek/prek run
just prek/prek run --all-files
```

To run only ESLint on a specific file:

```sh
just prek/prek run es --files src/example.ts
```

## install-prek-on-ubuntu

```bash
repo=https://github.com/j178/prek
url=$repo/releases/download/v0.5.11
curl --proto '=https' --tlsv1.2 -LsSf \
  "$url/prek-installer.sh" | sh
```

## install-prek-on-windows

```powershell
$repo = 'https://github.com/j178/prek'
$url = "$repo/releases/download/v0.5.11"
irm "$url/prek-installer.ps1" | iex
```

---

[1]: https://github.com/j178/prek
