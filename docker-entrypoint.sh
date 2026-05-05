#!/bin/sh
set -e

if [ -z "$DATABASE_URL" ]; then
  echo "DATABASE_URL is not set" >&2
  exit 1
fi

echo "Applying database schema (prisma db push)…"
./node_modules/.bin/prisma db push

exec node server.js
