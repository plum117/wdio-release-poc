#!/usr/bin/env bash
# POC only: starts Verdaccio in $REGISTRY_DIR (its storage/ may come from the actions cache),
# adds a user, and writes $REGISTRY_DIR/npmrc with its token. Use it with npm_config_userconfig.
set -euo pipefail
: "${REGISTRY_DIR:?}"
REGISTRY=http://localhost:4873/
mkdir -p "$REGISTRY_DIR/storage"
cp .github/verdaccio/config.yaml "$REGISTRY_DIR/config.yaml"
rm -f "$REGISTRY_DIR/htpasswd"
(npx -y verdaccio@7.2.1 --config "$REGISTRY_DIR/config.yaml" --listen 4873 > "$REGISTRY_DIR/verdaccio.log" 2>&1 &)
for _ in $(seq 1 60); do
  curl -sf "${REGISTRY}-/ping" > /dev/null && break
  sleep 1
done
token=$(curl -sf -X PUT "${REGISTRY}-/user/org.couchdb.user:poc" -H 'content-type: application/json' \
  -d '{"name":"poc","password":"poc-password"}' | node -pe 'JSON.parse(require("fs").readFileSync(0)).token')
[ -n "$token" ] && [ "$token" != undefined ] || { echo "no registry token" >&2; exit 1; }
echo "//localhost:4873/:_authToken=$token" > "$REGISTRY_DIR/npmrc"
echo "registry ready at $REGISTRY"
