#!/usr/bin/env bash
# Sync the IBGDC community manufacturers sheet into the site's 'manufacturers' section.
# Usage: scripts/sync_sheet.sh [--dry-run] [BASE_URL]
#   BASE_URL defaults to secrets/sync_base_url.txt, then https://wishiknewbgd.com
# The deployed endpoint /api/admin/sync-sheet does the work: it reads both sheet tabs, keeps only
# name, kind, city, MOQ, note and website (never phone numbers, contact names or addresses),
# adds new rows, updates rows it wrote before, never deletes, and skips rows an admin has edited.
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
DIR="${WISHIKNEWBGD_SECRETS:-$REPO/secrets}"
DRY=""; [ "${1:-}" = "--dry-run" ] && { DRY="1"; shift; }
BASE="${1:-$( [ -s "$DIR/sync_base_url.txt" ] && tr -d '[:space:]' < "$DIR/sync_base_url.txt" || echo https://wishiknewbgd.com)}"
TOKEN="$(tr -d '[:space:]' < "$DIR/sync_token.txt")"
BYPASS=""
case "$BASE" in *.vercel.app*) [ -s "$DIR/bypass_secret.txt" ] && BYPASS="$(tr -d '[:space:]' < "$DIR/bypass_secret.txt")";; esac
TMP="$(mktemp)"; trap 'rm -f "$TMP"' EXIT
# Vercel's default firewall now and then answers scripted calls with 403; retry a few times.
for TRY in 1 2 3 4; do
  CODE=$(curl -sS -o "$TMP" -w '%{http_code}' --max-time 120 -X POST \
    -H "Authorization: Bearer $TOKEN" ${BYPASS:+-H "x-vercel-protection-bypass: $BYPASS"} ${DRY:+-H "x-dry-run: 1"} \
    "$BASE/api/admin/sync-sheet")
  [ "$CODE" = "403" ] && [ "$TRY" -lt 4 ] && { sleep $((TRY * 30)); continue; }
  break
done
if [ "$CODE" != "200" ]; then echo "Sync failed: HTTP $CODE $(head -c 300 "$TMP")" >&2; exit 1; fi
python3 - "$TMP" <<'PY'
import json, sys
d = json.load(open(sys.argv[1]))
c = d["counts"]
print(("DRY RUN: " if d.get("dry") else "") + f"added {c['added']}, updated {c['updated']}, unchanged {c['unchanged']}, kept (admin edited) {c['kept_admin_edit']}, skipped {c['skipped']}")
for k in ("added", "updated", "kept_admin_edit", "skipped", "needs_note"):
    if d.get(k): print(f"  {k}: " + "; ".join(d[k]))
PY
