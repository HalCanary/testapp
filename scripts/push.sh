#! /bin/sh
set -e -u
cd "$(dirname "$0")/.."
. ./env.sh
podman tag testapp:latest "$IMAGE"
podman push "$IMAGE"


