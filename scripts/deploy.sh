#! /bin/sh
set -e -u
cd "$(dirname "$0")/.."
. ./env.sh
gcloud run deploy testapp \
  --image "$IMAGE" \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
