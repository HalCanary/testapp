#! /bin/sh
set -e -u
cd "$(dirname "$0")/.."
go test ./...
