#!/usr/bin/env python3
"""Reusable production deploy builder for wishiknewbgd (Vercel MCP, no CLI token needed).
1. Walks the repo root, sha1 of the actual bytes for every deployable file.
2. Leaves out old raster fallbacks under images/ that production never shipped (unused by the HTML),
   unless listed in --keep (new fallbacks we want to ship).
3. Writes deploy body JSON (pass to create_deployment as requestBody: "$file:<path>"),
   and to_upload.json: files whose sha Vercel has not seen (scripts/known_shas.json), with b64 copies
   for upload_file (requestBody "$file:<b64 path>", xVercelDigest=sha, contentLength=size).
Usage: python3 scripts/build_prod_body.py <prod_tree.json> <out_dir> [keep_prefixes...]
Tokens and secrets stay outside the repo. Do not commit the out_dir (it may contain b64 uploads).
"""
import hashlib, json, os, re, sys, base64
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = REPO
SKIP = {'dev.mjs', 'scripts_assetv.mjs', 'scripts_todo_report.mjs', 'DEPLOY_LOG.md', 'NOTES_resend.md'}
SKIP_ROOT_DIRS = {
    'content', 'data', 'scripts',  # build inputs, never public
    'guides_draft', 'launch', 'design_handoff', 'docs',
    'secrets', 'node_modules', '.vercel', '.git',
}
prod = json.load(open(sys.argv[1])); out = sys.argv[2]; keep = sys.argv[3:]
known = set(json.load(open(os.path.join(REPO, 'scripts', 'known_shas.json'))))
os.makedirs(out + '/b64', exist_ok=True)
files = []; up = []
for d, ds, fs in os.walk(ROOT):
    if d == ROOT:
        ds[:] = sorted(x for x in ds if x not in SKIP_ROOT_DIRS)
    else:
        ds[:] = sorted(x for x in ds if x not in ('node_modules', '.vercel', '.git'))
    for f in sorted(fs):
        p = os.path.join(d, f); rel = os.path.relpath(p, ROOT)
        if rel in SKIP or f.startswith('.'): continue
        if rel not in prod and re.match(r'images/.*\.(png|jpe?g)$', rel) and not any(rel.startswith(k) for k in keep): continue
        b = open(p, 'rb').read(); s = hashlib.sha1(b).hexdigest()
        files.append({'file': rel, 'sha': s, 'size': len(b)})
        if s not in known:
            bp = f'{out}/b64/{s}.b64'; open(bp, 'w').write(base64.b64encode(b).decode())
            up.append({'file': rel, 'sha': s, 'size': len(b), 'b64': bp})
missing = [f for f in prod if f not in {x['file'] for x in files}]
if missing: print('note: files in the previous production tree but not in this build (removed on purpose?):', len(missing), missing[:5], file=sys.stderr)
body = {'name': 'wishiknewbgd', 'project': 'prj_yyMpogSMrLfiJSUPTBDLDlIJFMxj', 'target': 'production', 'files': files}
json.dump(body, open(out + '/body.json', 'w'), separators=(',', ':'))
json.dump(up, open(out + '/to_upload.json', 'w'), indent=0)
print(len(files), 'files;', len(up), 'to upload')
