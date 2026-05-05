#! /bin/sh
set -e -u
cd "$(dirname "$0")/.."
podman build --target frontend-test .
podman build --target backend-test .


