#!/usr/bin/env bash
# Daily summary of Wish I Knew submissions and newsletter sign-ups.
# Usage: daily_digest.sh [hours]   (default 24)
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
DIR="${WISHIKNEWBGD_SECRETS:-$REPO/secrets}"
HOURS="${1:-24}"
BASE="$(tr -d '[:space:]' < "$DIR/base_url.txt")"
TOKEN="$(tr -d '[:space:]' < "$DIR/digest_token.txt")"
BYPASS=""
# Bypass header only for protected *.vercel.app previews; production is public.
case "$BASE" in *.vercel.app*) [ -s "$DIR/bypass_secret.txt" ] && BYPASS="$(tr -d '[:space:]' < "$DIR/bypass_secret.txt")";; esac
SINCE="$(date -u -d "-${HOURS} hours" +%Y-%m-%dT%H:%M:%SZ)"
TMP="$(mktemp)"; trap 'rm -f "$TMP"' EXIT
CODE=$(curl -sS -o "$TMP" -w '%{http_code}' --max-time 60 \
  -H "Authorization: Bearer $TOKEN" ${BYPASS:+-H "x-vercel-protection-bypass: $BYPASS"} \
  "$BASE/api/admin/digest?since=$SINCE")
if [ "$CODE" != "200" ]; then echo "Digest failed: HTTP $CODE from $BASE"; head -c 300 "$TMP"; echo; exit 1; fi
python3 - "$TMP" "$HOURS" <<'PY'
import json, sys
from datetime import datetime, timezone, timedelta
d = json.load(open(sys.argv[1])); hours = sys.argv[2]
IST = timezone(timedelta(hours=5, minutes=30))
def ist(s):
    return datetime.fromisoformat(s.replace('Z', '+00:00')).astimezone(IST).strftime('%d %b %H:%M IST') if s else ''
def dom(e):
    return ('@' + e.split('@', 1)[1]) if e and '@' in e else 'no email'
c = d['counts']
print(f"Wish I Knew digest, last {hours}h (since {ist(d['since'])})")
print(f"New suggestions: {c['new_entries']}  Edits: {c['edits']}  Newsletter sign-ups: {c['newsletter_signups']}")
print(f"Waiting for review now: {c['pending']}  Total subscribers: {c['subscribers']}")
for s in d['submissions']:
    p = s.get('proposed') or {}
    kind = 'edit' if s['kind'] == 'edit' else 'new'
    typ = s.get('section') or p.get('type') or ''
    print(f"- [{kind}] {typ}: {p.get('name','')} ({s['status']}, {ist(s['created_at'])}, {dom(s.get('email'))})")
for n in d['newsletter_signups']:
    print(f"- [newsletter] {dom(n['email'])} ({n['status']}, {ist(n['created_at'])})")
PY
