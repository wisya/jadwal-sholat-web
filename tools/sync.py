"""Salin data dari checkout lokal jadwal-sholat-api. Tidak mengakses jaringan."""
import hashlib
import re
import json
import sys
import zipfile
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = (Path(sys.argv[1]) if len(sys.argv) > 1 else root.parent / "jadwal-sholat-api") / "data"
cities = json.loads((source / "cities.json").read_text())
assert len({(c["lat"], c["lng"]) for c in cities}) == 517
assert len({c["id"] for c in cities}) == len(cities) == 522

# Simpan menit dalam dua digit basis 36, delapan waktu per hari.
digits = "0123456789abcdefghijklmnopqrstuvwxyz"


def encode(clock):
    h, m = map(int, clock.split(":"))
    assert 0 <= h < 24 and 0 <= m < 60
    a, b = divmod(h * 60 + m, 36)
    return digits[a] + digits[b]


months = {}
with zipfile.ZipFile(source / "sihat.zip") as archive:
    for name in sorted(archive.namelist()):
        rows = json.loads(archive.read(name))
        assert all(len(row) == 9 for row in rows)
        year, month = name[:-5].split("-")[-2:]
        for day, row in enumerate(rows, 1):
            assert row[0].endswith(f"{day:02}/{month}/{year}"), name
        months[name[:-5]] = "".join(encode(clock) for row in rows for clock in row[1:])

for name, value in [("cities", cities), ("archive", months)]:
    payload = json.dumps(value, ensure_ascii=False, separators=(",", ":"))
    (root / "data" / (name + ".js")).write_text(
        "const " + name + " = " + payload + ";\n"
        "if (typeof module !== 'undefined') module.exports = " + name + ";\n")
print(len(cities), "ID,", len(months), "bulan")

# A changed archive must also trigger the service worker update.
worker = root / "sw.js"
digest = hashlib.sha256((root / "data/archive.js").read_bytes()).hexdigest()
updated, count = re.subn(r"const ARCHIVE_SHA = '[a-f0-9]{64}';",
                         f"const ARCHIVE_SHA = '{digest}';", worker.read_text())
if count != 1:
    raise ValueError("ARCHIVE_SHA tidak ditemukan")
worker.write_text(updated)
