def main [
  --limit: int,
  ...paths: string,
] {
  if $limit == null {
    error make {msg: 'Missing --limit'}
  }

  mut failed = false
  for path in $paths {
    let count = open --raw $path | lines | length
    if $count > $limit {
      let actual = $"($path): ($count) lines"
      print -e $"($actual), limit ($limit)"
      $failed = true
    }
  }
  if $failed { exit 1 }
}
