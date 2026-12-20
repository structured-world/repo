#!/usr/bin/env bash
set -euo pipefail

metadata=$1
version=$2
root=$3
bundle="$metadata/documentation"
archive="$metadata/documentation.tar.xz"
manifest="$bundle/manifest.json"
files=(index.html docs.js docs.css openapi.json reference.js manifest.json)

[[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]
jq -e --arg version "$version" '
    .version == $version and
    (.files | keys) == ["docs.css", "docs.js", "index.html", "openapi.json", "reference.js"] and
    ([.files[] | test("^[0-9a-f]{64}$")] | all) and
    .schema_sha256 == .files["openapi.json"]
' "$manifest" >/dev/null

# The release exporter archives the documentation directory with GNU tar's
# final operand '.', producing the root entry and './' member paths.
expected=$(printf './\n'; printf './%s\n' "${files[@]}")
actual=$(tar -tJf "$archive")
[[ $(sort <<< "$actual") == $(sort <<< "$expected") ]]
for file in "${files[@]}"; do
    [[ -f "$bundle/$file" && ! -L "$bundle/$file" ]]
    if [[ "$file" != manifest.json ]]; then
        hash=$(jq -er --arg file "$file" '.files[$file]' "$manifest")
        printf '%s  %s\n' "$hash" "$bundle/$file" | sha256sum -c -
    fi
    tar -xOJf "$archive" "./$file" | cmp - "$bundle/$file"
done

destination="$root/v$version"
if [[ -d "$destination" ]]; then
    for file in "${files[@]}"; do
        cmp "$bundle/$file" "$destination/$file"
    done
    cmp "$archive" "$destination/documentation.tar.xz"
else
    mkdir -p "$destination"
    for file in "${files[@]}"; do
        cp "$bundle/$file" "$destination/$file"
    done
    cp "$archive" "$destination/documentation.tar.xz"
fi

{
    printf '%s\n' '<!doctype html><html lang="en"><meta charset="utf-8"><title>Tetherloom documentation</title><h1>Tetherloom documentation</h1><p>Select the version matching your installation.</p><ul>'
    while IFS= read -r name; do
        version_dir=${name##*/}
        if [[ "$version_dir" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
            printf '<li><a href="%s/index.html">%s</a> (<a href="%s/documentation.tar.xz">offline archive</a>)</li>\n' "$version_dir" "$version_dir" "$version_dir"
        fi
    done < <(find "$root" -mindepth 1 -maxdepth 1 -type d | sort -Vr)
    printf '%s\n' '</ul></html>'
} > "$root/index.html"
