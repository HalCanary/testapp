#! /bin/sh
set -e -u
cd "$(dirname "$0")/.."
podman build --platform linux/arm64 -t testapp:arm64 .	
podman build --platform linux/amd64 -t testapp:amd64 .
