"""Prepare browser data and a small static-preview rollup from retained source CSVs."""
import csv
import hashlib
import io
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1] / 'prototype/assets/work-sample'
manifest_path = root / 'data-sources.json'
manifest = json.loads(manifest_path.read_text())
names = {'the_alder': 'The Alder', 'marlowe_house': 'Marlowe House', 'linden_court': 'Linden Court', 'harbor_pine': 'Harbor & Pine', 'the_wren': 'The Wren', 'sycamore_yards': 'Sycamore Yards'}
signed = {'Closed', 'Confirmed to Close', 'Executed Contract'}
projects = []
for source in manifest['sources']:
    raw = (root / source['file']).read_bytes()
    assert hashlib.sha256(raw).hexdigest() == source['sha256']
    assert hashlib.sha1(b'blob ' + str(len(raw)).encode() + b'\0' + raw).hexdigest() == source['gitBlob']
    units = [{'unit': row['Unit'], 'floor': int(row['Floor']), 'type': row['Type'], 'status': row['Status'], 'price': int(row['Sale price ($)']), 'contractSigned': row['Contract signed'], 'closingDate': row['Closing date']} for row in csv.DictReader(io.StringIO(raw.decode()))]
    key = Path(source['file']).stem
    projects.append({'id': key, 'name': names[key], 'units': units})
projects.sort(key=lambda p: list(names).index(p['id']))
data = (json.dumps(projects, separators=(',', ':')) + '\n').encode()
(root / 'sample-data.json').write_bytes(data)
rows = [unit for project in projects for unit in project['units']]
preview = {'totalUnits': len(rows), 'signedUnits': sum(unit['status'] in signed for unit in rows), 'signedValue': sum(unit['price'] for unit in rows if unit['status'] in signed), 'projects': []}
for project in projects:
    units = project['units']
    preview['projects'].append({'name': project['name'], 'total': len(units), 'signed': sum(u['status'] in signed for u in units), 'progress': sum(u['status'] in {'Reserved', 'Contract Out'} for u in units), 'available': sum(u['status'] == 'Available' for u in units)})
preview_bytes = ('// Derived from retained illustrative CSVs by scripts/prepare-work-sample.py.\nexport const PREVIEW=' + json.dumps(preview, separators=(',', ':')) + ';\n').encode()
(root / 'preview-data.mjs').write_bytes(preview_bytes)
manifest['purpose'] = 'Illustrative data only; CSV sources retained verbatim. Prepared JSON preserves unit, floor, type, status, price, contract signed and closing date. No invented rows.'
manifest['prepared'] = {'file': 'sample-data.json', 'sha256': hashlib.sha256(data).hexdigest()}
manifest['preview'] = {'file': 'preview-data.mjs', 'sha256': hashlib.sha256(preview_bytes).hexdigest(), 'source': 'sample-data.json'}
manifest_path.write_text(json.dumps(manifest, indent=2) + '\n')
print(f"Prepared {len(projects)} projects, {len(rows)} units; preview signed units: {preview['signedUnits']}.")
