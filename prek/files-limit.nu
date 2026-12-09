def main [--limit: int, --scope: string = "all"] {
  if $limit == null {
    error make {msg: 'Missing --limit'}
  }

  let dirs = match $scope {
    all => []
    changed => {
      ^git diff --cached --no-renames --name-only -z
        | split row (char nul)
        | where {|path| $path != "" }
        | each {|path|
          $"./($path)" | split row "/"
            | drop | str join "/"
        }
        | uniq
    }
    _ => {
      error make {msg: 'Use --scope all or changed'}
    }
  }
  if $scope == "changed" and ($dirs | is-empty) {
    return
  }

  let tracked = ^git ls-files -z
    | split row (char nul)

  let entries = $tracked
    | where {|path| $path != "" }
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

  let violations = $entries
    | where {|row|
      $scope == "all" or $row.directory in $dirs
    }
    | group-by directory
    | items {|directory, children|
      {
        directory: $directory
        count: ($children | length)
      }
    }
    | where count > $limit
    | sort-by directory

  for row in $violations {
    let actual = $"($row.directory): ($row.count)"
    print -e $"($actual) entries, limit ($limit)"
  }
  if ($violations | is-not-empty) { exit 1 }
}
