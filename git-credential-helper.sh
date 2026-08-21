#!/bin/bash
# Git credential helper that reads GITHUB_TOKEN from environment
echo "username=x-access-token"
echo "password=${GITHUB_TOKEN}"
