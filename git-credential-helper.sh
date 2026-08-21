#!/bin/bash
# Git credential helper scoped to GitHub only.
# Reads from stdin the credential fields Git sends (protocol=, host=, etc.)
# Only responds with credentials when the request is for https://github.com.

protocol=""
host=""

while IFS= read -r line; do
  [ -z "$line" ] && break
  case "$line" in
    protocol=*) protocol="${line#protocol=}" ;;
    host=*)     host="${line#host=}" ;;
  esac
done

if [ "$protocol" = "https" ] && [ "$host" = "github.com" ]; then
  echo "username=x-access-token"
  echo "password=${GITHUB_TOKEN}"
fi
