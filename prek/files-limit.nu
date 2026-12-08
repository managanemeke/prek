def main [--limit: int] {
  if $limit == null { error make {msg: 'Missing --limit'} }

  let tracked = ^git ls-files -z | split row (char nul)

  let entries = $tracked | where {|path| $path != "" }
    | each {|path|
      mut directory = "."
      mut children = []
      for name in ($path | split row "/") {
        $children = $children | append {
          directory: $directory
          name: $name
        }
        $directory = $"($directory)/($name)"
      }
      $children
    }
    | flatten | uniq

  $entries
}
