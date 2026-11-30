#!/usr/bin/env bash
# Print the version of the next release candidate of a release: 3.1.2-rc-1, or one
# past the highest candidate that release has a branch for.
#
# usage: next-candidate.sh <version> < refs      (no leading v)
#
# Reads one ref a line and counts the ones named rc/v<version>-rc-<n>. Past the
# highest rather than after the count, so a candidate in the middle whose branch was
# deleted does not have a later one take its number and overwrite its images.
set -euo pipefail

version=${1:?usage: next-candidate.sh <version> < refs}
if ! [[ $version =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "next-candidate: not a release version: $version" >&2
  exit 1
fi

highest=0
while read -r ref || [[ -n $ref ]]; do
  case $ref in
  refs/heads/rc/v"$version"-rc-*) number=${ref##*-rc-} ;;
  *) continue ;;
  esac
  if [[ $number =~ ^[0-9]+$ ]] && ((10#$number > highest)); then
    highest=$((10#$number))
  fi
done
echo "$version-rc-$((highest + 1))"
