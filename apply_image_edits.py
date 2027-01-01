#!/usr/bin/env python3
"""Apply the Dec 31 2026 image replacement to this repository.

Reads image-edit-ops.json (uploads, exact-string replacements,
deletions, appends) and the unzipped replacement-images/ folder.
Fails loudly, listing every problem, before writing anything if an
expected string or file is missing. Run from the repository root:
    python3 apply_image_edits.py <unzipped-images-dir>
"""
import json, pathlib, shutil, sys

ROOT = pathlib.Path.cwd()
IMG = pathlib.Path(sys.argv[1]).resolve()
ops = json.loads((ROOT / 'image-edit-ops.json').read_text())
problems = []

# --- validate everything first ---
for u in ops['uploads']:
    if not (IMG / u['src']).exists():
        problems.append(f"missing upload source {u['src']}")
texts = {}
for r in ops['replacements']:
    p = ROOT / r['path']
    if r['path'] not in texts:
        texts[r['path']] = p.read_text() if p.exists() else None
    if texts[r['path']] is None:
        problems.append(f"missing file {r['path']}")
for d in ops['deletions']:
    if not (ROOT / d).exists():
        problems.append(f"missing deletion target {d}")
# simulate replacements in order to catch missing/duplicate strings
sim = dict(texts)
for r in ops['replacements']:
    t = sim.get(r['path'])
    if t is None:
        continue
    n = t.count(r['old'])
    if n != 1:
        problems.append(f"{r['path']}: expected exactly 1 occurrence, "
                        f"found {n}: {r['old'][:90]!r}")
    else:
        sim[r['path']] = t.replace(r['old'], r['new'], 1)
if problems:
    print("NOT APPLYING. Problems found:")
    for p in problems:
        print(" -", p)
    sys.exit(1)

# --- apply ---
for path, t in sim.items():
    if t != texts[path]:
        (ROOT / path).write_text(t)
for a in ops['appends']:
    p = ROOT / a['path']
    t = p.read_text()
    if 'Image history:' not in t:
        p.write_text(t.rstrip() + '\n' + a['text'])
for u in ops['uploads']:
    dest = ROOT / u['dest']
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(IMG / u['src'], dest)
for d in ops['deletions']:
    (ROOT / d).unlink()
# favicon in site.json
sj = ROOT / 'src/site.json'
data = json.loads(sj.read_text())
data['favicon'] = ops['site_json_favicon']
sj.write_text(json.dumps(data, indent=2) + '\n')
print(f"Applied: {len(ops['uploads'])} uploads, "
      f"{len(ops['replacements'])} replacements, "
      f"{len(ops['deletions'])} deletions, "
      f"{len(ops['appends'])} history notes, favicon set.")
