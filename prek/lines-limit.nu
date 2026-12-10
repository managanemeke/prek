def main [
  --limit: int,
  --scope: string = "all",
  ...paths: string,
] {
  if $limit == null {
    error make {msg: 'Missing --limit'}
  }

  let selected = match $scope {
    all => $paths
    changed => {
      let staged = ^git diff --cached --name-only -z
        | split row (char nul)
      $paths | where {|path| $path in $staged }
    }
    _ => {
      error make {msg: 'Use --scope all or changed'}
    }
  }

  mut failed = false
  for path in $selected {
    let count = open --raw $path | lines | length
    if $count > $limit {
      let actual = $"($path): ($count) lines"
      print -e $"($actual), limit ($limit)"
      $failed = true
    }
  }
  if $failed { exit 1 }
}
