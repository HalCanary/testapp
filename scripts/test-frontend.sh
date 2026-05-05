#! /bin/sh
set -e -u
cd "$(dirname "$0")/.."
cd frontend
npm run test:run

