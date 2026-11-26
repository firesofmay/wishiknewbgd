#!/usr/bin/env python3
"""Build a Vercel create_deployment body with sha refs for deployable site files.
Usage: python3 scripts/build_deploy_body.py <target: production|preview> <out.json>
Also writes <out>.manifest.json : [{file, sha, size, abspath}]
This walks the repo the same way as build_prod_body.py (skips build inputs and docs).
Prefer build_prod_body.py when updating production, so unchanged files stay as known shas.
"""
import hashlib, json, os, sys
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = REPO
SKIP_DIRS = {'node_modules', '.vercel', '.git'}
SKIP_ROOT_DIRS = {
    'content', 'data', 'scripts',
    'guides_draft', 'launch', 'design_handoff', 'docs',
    'secrets', 'node_modules', '.vercel', '.git',
}
SKIP_FILES = {'dev.mjs', 'scripts_assetv.mjs', 'scripts_todo_report.mjs', 'DEPLOY_LOG.md', 'NOTES_resend.md'}
target, out = sys.argv[1], sys.argv[2]
files = []; man = []
for d, ds, fs in os.walk(ROOT):
    if d == ROOT:
        ds[:] = sorted(x for x in ds if x not in SKIP_ROOT_DIRS)
    else:
        ds[:] = sorted(x for x in ds if x not in SKIP_DIRS)
    for f in sorted(fs):
        p = os.path.join(d, f); rel = os.path.relpath(p, ROOT)
        if rel in SKIP_FILES or f.startswith('.'): continue
        b = open(p, 'rb').read(); s = hashlib.sha1(b).hexdigest()
        files.append({'file': rel, 'sha': s, 'size': len(b)}); man.append({'file': rel, 'sha': s, 'size': len(b), 'abspath': p})
body = {'name': 'wishiknewbgd', 'project': 'prj_yyMpogSMrLfiJSUPTBDLDlIJFMxj', 'files': files}
if target == 'production': body['target'] = 'production'
json.dump(body, open(out, 'w'), separators=(',', ':'))
json.dump(man, open(out + '.manifest.json', 'w'))
print(len(files), 'files', sum(x['size'] for x in files), 'bytes')
