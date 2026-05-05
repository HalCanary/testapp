#! /bin/sh
set -e -u
cd "$(dirname "$0")/.."
podman run --rm -p 8080:8080 testapp:latest

