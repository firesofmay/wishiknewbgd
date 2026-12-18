#!/usr/bin/env python3
"""Build a deploy body from a clean checkout of one commit, with a fresh entries snapshot.

Usage:
  python3 scripts/release_build.py <commit> <preview|production> <out_dir> <prod_tree.json> (--db | --from-rows=<file>) [--allow-no-snapshot]

Steps:
  1. Check out <commit> in a temporary git worktree, never the working copy, so uncommitted edits cannot ship.
  2. Build lib/entries_snapshot.json there from the database (--db uses DATABASE_URL) or from a rows file
     (--from-rows=<file>: the rows of one SQL statement that returns the approved rows plus n and v on every row,
     optionally as { rows: [...], changes: [...] } to bundle the /changes list).
  3. Refuse to continue if the snapshot is missing or invalid. For production this is always fatal.
     For a preview, --allow-no-snapshot lets it continue in the database fallback mode.
  4. Run build_prod_body.py in that worktree to write the deploy body and the upload list, and check the snapshot is in it.
The worktree is removed at the end. Tokens and secrets stay outside the repo.
"""
import json, os, subprocess, sys, tempfile, shutil

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def die(msg):
    print('RELEASE BUILD REFUSED: ' + msg, file=sys.stderr)
    sys.exit(1)

def run(cmd, cwd):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True)
    return r.returncode, (r.stdout + r.stderr).strip()

args = sys.argv[1:]
allow_missing = '--allow-no-snapshot' in args
args = [a for a in args if a != '--allow-no-snapshot']
if len(args) != 5:
    die(__doc__)
commit, target, out, prod_tree, source = args[0], args[1], os.path.abspath(args[2]), os.path.abspath(args[3]), args[4]
if target not in ('preview', 'production'):
    die('target must be preview or production')
rows = None
if source.startswith('--from-rows='):
    rows = os.path.abspath(source.split('=', 1)[1])
elif source != '--db':
    die('last argument must be --db or --from-rows=<file>')

r = subprocess.run(['git', 'rev-parse', '--verify', commit + '^{commit}'], cwd=REPO, capture_output=True, text=True)
if r.returncode:
    die('unknown commit ' + commit)
sha = r.stdout.strip()

wt = tempfile.mkdtemp(prefix='wik-release-')
try:
    code, msg = run(['git', 'worktree', 'add', '--detach', wt, sha], REPO)
    if code:
        die('could not create the worktree: ' + msg)
    nm = os.path.join(REPO, 'node_modules')
    if os.path.isdir(nm) and not os.path.exists(os.path.join(wt, 'node_modules')):
        os.symlink(nm, os.path.join(wt, 'node_modules'))
    cmd = ['node', 'scripts/build_entries_snapshot.mjs'] + (['--from-rows', rows] if rows else [])
    code, msg = run(cmd, wt)
    print(msg)
    snap_path = os.path.join(wt, 'lib', 'entries_snapshot.json')
    problem, snap = None, None
    if code or not os.path.exists(snap_path):
        problem = 'the snapshot could not be built'
    else:
        try:
            snap = json.load(open(snap_path))
            if not snap.get('rows') or not str(snap.get('ver', '')).startswith(str(len(snap['rows'])) + ':'):
                problem = 'the snapshot is empty or its fingerprint does not match its rows'
            elif rows:
                src = json.load(open(rows))
                if isinstance(src, dict):
                    src = src.get('rows') or []
                if not src or snap['ver'] != str(src[0]['n']) + ':' + src[0]['v']:
                    problem = 'the snapshot fingerprint differs from the rows it was built from'
        except Exception as e:
            problem = 'the snapshot is unreadable: ' + str(e)
    if problem:
        if target == 'production' or not allow_missing:
            die(problem + '. Nothing was built.')
        print('WARNING: ' + problem + '. Preview continues in database fallback mode.')
    else:
        print('snapshot ok:', snap['ver'], 'built', snap.get('builtAt'))
    os.makedirs(out, exist_ok=True)
    code, msg = run(['python3', 'scripts/build_prod_body.py', prod_tree, out], wt)
    print(msg)
    if code:
        die('build_prod_body.py failed')
    body = json.load(open(os.path.join(out, 'body.json')))
    if not problem and 'lib/entries_snapshot.json' not in {f['file'] for f in body['files']}:
        die('the snapshot is not in the deploy body')
    if target == 'preview':
        body.pop('target', None)
        json.dump(body, open(os.path.join(out, 'body.json'), 'w'), separators=(',', ':'))
    json.dump({'commit': sha, 'target': target, 'snapshot': None if problem else snap['ver']}, open(os.path.join(out, 'release_info.json'), 'w'))
    if not problem:
        # Keep a copy of every release snapshot outside the repo, as a backup of the entries.
        bdir = '/workspace/wishiknewbgd/ops/backups'
        os.makedirs(bdir, exist_ok=True)
        stamp = snap.get('builtAt', '').replace(':', '-')[:19] or 'unknown'
        shutil.copyfile(snap_path, os.path.join(bdir, 'entries_snapshot_' + target + '_' + sha[:7] + '_' + stamp + '.json'))
    print('built', target, 'body from commit', sha[:7], 'in', out)
finally:
    subprocess.run(['git', 'worktree', 'remove', '--force', wt], cwd=REPO, capture_output=True)
    shutil.rmtree(wt, ignore_errors=True)
